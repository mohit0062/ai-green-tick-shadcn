import "server-only";
import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import type { DatabaseSync } from "node:sqlite";
import { getDb, tx } from "./db";
import { adminSecret, secureCookies } from "./env";
import { audit } from "./audit";
import { badRequest, forbidden, tooMany, unauthorized } from "./errors";
import { dummyVerify, verifyPassword } from "./core/password.mjs";

export type SessionUser = {
  id: number;
  email: string;
  name: string;
  roleId: number;
  roleKey: string;
  roleName: string;
  permissions: Set<string>;
};
export type Session = { user: SessionUser; tokenHash: string };

const IDLE_MS = 2 * 60 * 60 * 1000;
const ABSOLUTE_MS = 12 * 60 * 60 * 1000;
const TOUCH_MS = 60 * 1000;

const WINDOW_MS = 15 * 60 * 1000;
const LOCK_MS = 15 * 60 * 1000;
const MAX_PER_ACCOUNT = 5;
// shortcut: an IP is shared by an office or a phone network, so its limit is higher than the per-account one. Tune with real traffic.
const MAX_PER_IP = 30;
const MAX_PASSWORD_LEN = 200;
/** Most rows login_attempts may hold. */
const MAX_ROWS = 5000;
/** Most failed or blocked sign-ins written to the audit log per 15 minutes. */
const MAX_LOGIN_AUDIT_PER_WINDOW = 200;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cookieName = () => (secureCookies() ? "__Host-ais_admin" : "ais_admin");
const hmac = (s: string) => crypto.createHmac("sha256", adminSecret()).update(s).digest("hex");

/** Constant-time string compare. Both sides are hashed first, so a different length does not leak. */
export function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Token for state-changing requests. It is tied to the session, so it dies with it. */
export const csrfFor = (s: Session): string => hmac("csrf:" + s.tokenHash);

export function loadPermissions(db: DatabaseSync, roleId: number, roleKey: string): Set<string> {
  // The super admin role always holds every permission, including ones added later.
  const rows =
    roleKey === "super_admin"
      ? db.prepare("SELECT key AS p FROM permissions").all()
      : db.prepare("SELECT permission AS p FROM role_permissions WHERE role_id = ?").all(roleId);
  return new Set(rows.map((r) => String(r.p)));
}

/** The signed-in session for this request, or null. Throws if the database or ADMIN_SECRET is not available. */
export async function currentSession(): Promise<Session | null> {
  const token = (await cookies()).get(cookieName())?.value;
  if (!token || token.length > 100) return null;
  const db = getDb();
  const tokenHash = hmac(token);
  const row = db
    .prepare(
      `SELECT s.id AS sid, s.created_at, s.last_seen_at, s.expires_at, u.id, u.email, u.name, u.disabled, u.role_id, r.key AS role_key, r.name AS role_name
       FROM sessions s JOIN users u ON u.id = s.user_id JOIN roles r ON r.id = u.role_id WHERE s.token_hash = ?`,
    )
    .get(tokenHash);
  if (!row) return null;
  const now = Date.now();
  const last = Number(row.last_seen_at);
  if (row.disabled || now > Number(row.expires_at) || now - last > IDLE_MS) {
    db.prepare("DELETE FROM sessions WHERE id = ?").run(Number(row.sid));
    return null;
  }
  if (now - last > TOUCH_MS) db.prepare("UPDATE sessions SET last_seen_at = ? WHERE id = ?").run(now, Number(row.sid));
  const roleKey = String(row.role_key);
  return {
    tokenHash,
    user: {
      id: Number(row.id),
      email: String(row.email),
      name: String(row.name),
      roleId: Number(row.role_id),
      roleKey,
      roleName: String(row.role_name),
      permissions: loadPermissions(db, Number(row.role_id), roleKey),
    },
  };
}

export function revokeUserSessions(userId: number, db: DatabaseSync = getDb()): void {
  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(userId);
}

/**
 * Counts one attempt for `key` before the password is checked, so parallel guesses cannot all slip in before the first failure is saved.
 * Returns false when the key is locked or the attempt goes over `max`.
 */
function hit(key: string, max: number): boolean {
  return tx((db) => {
    const now = Date.now();
    // Old rows (e.g. one per mistyped email) are removed here too, so the table cannot grow without limit.
    db.prepare("DELETE FROM login_attempts WHERE locked_until < ? AND window_start < ?").run(now, now - WINDOW_MS);
    const row = db.prepare("SELECT failures, window_start, locked_until FROM login_attempts WHERE key = ?").get(key);
    if (row && Number(row.locked_until) > now) return false;
    if (!row || now - Number(row.window_start) > WINDOW_MS) {
      // Hard cap: a flood of new keys (random emails) cannot grow the table past MAX_ROWS. Drop the oldest unlocked rows first.
      if (Number(db.prepare("SELECT COUNT(*) AS n FROM login_attempts").get()!.n) >= MAX_ROWS) {
        db.prepare(
          "DELETE FROM login_attempts WHERE key IN (SELECT key FROM login_attempts ORDER BY (locked_until > ?), window_start LIMIT ?)",
        ).run(now, MAX_ROWS / 4);
      }
      db.prepare("INSERT OR REPLACE INTO login_attempts (key, failures, window_start, locked_until) VALUES (?,?,?,0)").run(key, 1, now);
      return true;
    }
    const failures = Number(row.failures) + 1;
    const lockedUntil = failures > max ? now + LOCK_MS : 0;
    db.prepare("UPDATE login_attempts SET failures = ?, locked_until = ? WHERE key = ?").run(failures, lockedUntil, key);
    return failures <= max;
  });
}

/** True while a failed or blocked sign-in may still be written to the audit log. A flood of attempts cannot fill the log. */
const mayAuditLogin = (): boolean => hit("audit:login", MAX_LOGIN_AUDIT_PER_WINDOW);

/** A super admin clears the sign-in lock for one account (every IP). Needed when someone else's guesses locked it. */
export function unlockLogins(actor: SessionUser, ip: string, email: string): number {
  if (actor.roleKey !== "super_admin") throw forbidden("Only a super admin can unlock sign-in.");
  const prefix = `acct:${email.trim().toLowerCase().slice(0, 200)}|`;
  const n = Number(getDb().prepare("DELETE FROM login_attempts WHERE substr(key, 1, length(?)) = ?").run(prefix, prefix).changes);
  audit({ user: actor, ip, action: "auth.unlock", targetType: "user", targetId: email.slice(0, 120), summary: `Cleared sign-in lock for ${email.slice(0, 120)}` });
  return n;
}

/** After a good attempt: forget the account counter and give back the IP attempt. */
function clearHit(accountKey: string, ipKey: string | null): void {
  const db = getDb();
  db.prepare("DELETE FROM login_attempts WHERE key = ?").run(accountKey);
  if (ipKey) db.prepare("UPDATE login_attempts SET failures = MAX(failures - 1, 0) WHERE key = ?").run(ipKey);
}

function purgeOld(db: DatabaseSync, now: number): void {
  db.prepare("DELETE FROM login_attempts WHERE locked_until < ? AND window_start < ?").run(now, now - WINDOW_MS);
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(now);
}

/** `ip` is "local" when the real client address is unknown (no trusted proxy). Then only the account limit applies. */
const ipKeyOf = (ip: string) => (ip && ip !== "local" ? `ip:${ip}` : null);

export async function login(emailInput: string, password: string, ip: string): Promise<SessionUser> {
  const email = emailInput.trim().toLowerCase().slice(0, 200);
  if (password.length > MAX_PASSWORD_LEN) throw badRequest("Password is too long.");
  // The lock is per email AND address, so a stranger guessing from elsewhere cannot lock the owner out. It ends by itself after LOCK_MS.
  const accountKey = `acct:${email}|${ip || "local"}`;
  const ipKey = ipKeyOf(ip);
  const okAccount = hit(accountKey, MAX_PER_ACCOUNT);
  const okIp = ipKey ? hit(ipKey, MAX_PER_IP) : true;
  if (!okAccount || !okIp) {
    if (mayAuditLogin()) audit({ ip, actorEmail: EMAIL_RE.test(email) ? email : "(invalid)", action: "auth.login_blocked", summary: "Sign-in blocked by rate limit" });
    throw tooMany();
  }

  const db = getDb();
  const u = db
    .prepare(
      "SELECT u.id, u.email, u.name, u.password_hash, u.disabled, u.role_id, r.key AS role_key, r.name AS role_name FROM users u JOIN roles r ON r.id = u.role_id WHERE u.email = ?",
    )
    .get(email);
  let good = false;
  if (u && !u.disabled) good = await verifyPassword(password, String(u.password_hash));
  else await dummyVerify(password);
  if (!u || !good) {
    // The typed text is stored only when it looks like an email, so a password typed into the email box never reaches the log.
    if (mayAuditLogin()) audit({ ip, actorEmail: EMAIL_RE.test(email) ? email : "(invalid)", action: "auth.login_failed", summary: "Wrong email or password" });
    throw unauthorized("Wrong email or password.");
  }

  clearHit(accountKey, ipKey);
  const now = Date.now();
  const token = crypto.randomBytes(32).toString("base64url");
  const ua = ((await headers()).get("user-agent") ?? "").slice(0, 200);
  const roleKey = String(u.role_key);
  const user: SessionUser = {
    id: Number(u.id),
    email: String(u.email),
    name: String(u.name),
    roleId: Number(u.role_id),
    roleKey,
    roleName: String(u.role_name),
    permissions: loadPermissions(db, Number(u.role_id), roleKey),
  };
  tx((d) => {
    purgeOld(d, now);
    d.prepare("INSERT INTO sessions (user_id, token_hash, created_at, last_seen_at, expires_at, user_agent) VALUES (?,?,?,?,?,?)").run(
      user.id,
      hmac(token),
      now,
      now,
      now + ABSOLUTE_MS,
      ua,
    );
    d.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").run(new Date(now).toISOString(), user.id);
    audit({ user, ip, action: "auth.login", targetType: "user", targetId: String(user.id), summary: "Signed in" }, d);
  });
  (await cookies()).set(cookieName(), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookies(),
    path: "/",
    maxAge: Math.floor(ABSOLUTE_MS / 1000),
  });
  return user;
}

export async function logout(ip: string): Promise<void> {
  const s = await currentSession();
  if (s) {
    getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(s.tokenHash);
    audit({ user: s.user, ip, action: "auth.logout", targetType: "user", targetId: String(s.user.id), summary: "Signed out" });
  }
  (await cookies()).delete(cookieName());
}

/** Step-up: the caller types their own password again before a risky change. Limited per user, and failures are logged. */
export async function confirmPassword(user: SessionUser, password: string, ip = "unknown"): Promise<void> {
  if (typeof password !== "string" || password.length < 1 || password.length > MAX_PASSWORD_LEN) throw badRequest("Enter your password.");
  const key = `confirm:${user.id}`;
  if (!hit(key, MAX_PER_ACCOUNT)) {
    audit({ user, ip, action: "auth.confirm_blocked", summary: "Password check blocked by rate limit" });
    throw tooMany();
  }
  const row = getDb().prepare("SELECT password_hash FROM users WHERE id = ? AND disabled = 0").get(user.id);
  const good = row ? await verifyPassword(password, String(row.password_hash)) : false;
  if (!good) {
    audit({ user, ip, action: "auth.confirm_failed", summary: "Wrong password at a password check" });
    throw forbidden("Your password is not correct.");
  }
  getDb().prepare("DELETE FROM login_attempts WHERE key = ?").run(key);
}

/** Only a super admin may give or change the super admin role (or touch a super admin account). */
export function assertMaySetRole(actor: SessionUser, roleKey: string): void {
  if (roleKey === "super_admin" && actor.roleKey !== "super_admin") throw forbidden("Only a super admin can do this for the super admin role.");
}

/** A role editor cannot hand out a permission they do not hold themselves (a super admin holds all). */
export function assertMayGrant(actor: SessionUser, permissions: string[]): void {
  if (actor.roleKey === "super_admin") return;
  const missing = permissions.filter((p) => !actor.permissions.has(p));
  if (missing.length) throw forbidden(`You cannot grant permissions you do not have: ${missing.join(", ")}`);
}
