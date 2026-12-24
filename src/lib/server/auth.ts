import "server-only";
import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { getDb, tx, type Db } from "./db";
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

export async function loadPermissions(db: Db, roleId: number, roleKey: string): Promise<Set<string>> {
  // The super admin role always holds every permission, including ones added later.
  const keys =
    roleKey === "super_admin"
      ? (await db.permissions.findMany({ select: { key: true } })).map((r) => r.key)
      : (await db.role_permissions.findMany({ where: { role_id: roleId }, select: { permission: true } })).map((r) => r.permission);
  return new Set(keys);
}

/** The signed-in session for this request, or null. Throws if the database or ADMIN_SECRET is not available. */
export async function currentSession(): Promise<Session | null> {
  const token = (await cookies()).get(cookieName())?.value;
  if (!token || token.length > 100) return null;
  const db = getDb();
  const tokenHash = hmac(token);
  const row = await db.sessions.findUnique({ where: { token_hash: tokenHash }, include: { user: { include: { role: true } } } });
  if (!row) return null;
  const now = Date.now();
  const last = Number(row.last_seen_at);
  const u = row.user;
  if (u.disabled || now > Number(row.expires_at) || now - last > IDLE_MS) {
    await db.sessions.deleteMany({ where: { id: row.id } });
    return null;
  }
  if (now - last > TOUCH_MS) await db.sessions.updateMany({ where: { id: row.id }, data: { last_seen_at: BigInt(now) } });
  return {
    tokenHash,
    user: {
      id: u.id,
      email: u.email,
      name: u.name,
      roleId: u.role_id,
      roleKey: u.role.key,
      roleName: u.role.name,
      permissions: await loadPermissions(db, u.role_id, u.role.key),
    },
  };
}

export async function revokeUserSessions(userId: number, db: Db = getDb()): Promise<void> {
  await db.sessions.deleteMany({ where: { user_id: userId } });
}

/**
 * Counts one attempt for `key` before the password is checked, so parallel guesses cannot all slip in before the first failure is saved.
 * Returns false when the key is locked or the attempt goes over `max`.
 */
function hit(key: string, max: number): Promise<boolean> {
  return tx(async (db) => {
    const now = Date.now();
    // Old rows (e.g. one per mistyped email) are removed here too, so the table cannot grow without limit.
    await db.login_attempts.deleteMany({ where: { locked_until: { lt: BigInt(now) }, window_start: { lt: BigInt(now - WINDOW_MS) } } });
    const row = await db.login_attempts.findUnique({ where: { key } });
    if (row && Number(row.locked_until) > now) return false;
    if (!row || now - Number(row.window_start) > WINDOW_MS) {
      // Hard cap: a flood of new keys (random emails) cannot grow the table past MAX_ROWS. Drop the oldest unlocked rows first.
      if ((await db.login_attempts.count()) >= MAX_ROWS) {
        const n = MAX_ROWS / 4;
        const unlocked = await db.login_attempts.findMany({ where: { locked_until: { lte: BigInt(now) } }, orderBy: { window_start: "asc" }, take: n, select: { key: true } });
        const locked = unlocked.length < n ? await db.login_attempts.findMany({ where: { locked_until: { gt: BigInt(now) } }, orderBy: { window_start: "asc" }, take: n - unlocked.length, select: { key: true } }) : [];
        await db.login_attempts.deleteMany({ where: { key: { in: [...unlocked, ...locked].map((r) => r.key) } } });
      }
      await db.login_attempts.upsert({
        where: { key },
        create: { key, failures: 1, window_start: BigInt(now), locked_until: BigInt(0) },
        update: { failures: 1, window_start: BigInt(now), locked_until: BigInt(0) },
      });
      return true;
    }
    const failures = row.failures + 1;
    const lockedUntil = failures > max ? now + LOCK_MS : 0;
    await db.login_attempts.update({ where: { key }, data: { failures, locked_until: BigInt(lockedUntil) } });
    return failures <= max;
  });
}

/** True while a failed or blocked sign-in may still be written to the audit log. A flood of attempts cannot fill the log. */
const mayAuditLogin = (): Promise<boolean> => hit("audit:login", MAX_LOGIN_AUDIT_PER_WINDOW);

/** A super admin clears the sign-in lock for one account (every IP). Needed when someone else's guesses locked it. */
export async function unlockLogins(actor: SessionUser, ip: string, email: string): Promise<number> {
  if (actor.roleKey !== "super_admin") throw forbidden("Only a super admin can unlock sign-in.");
  const prefix = `acct:${email.trim().toLowerCase().slice(0, 200)}|`;
  const n = (await getDb().login_attempts.deleteMany({ where: { key: { startsWith: prefix } } })).count;
  await audit({ user: actor, ip, action: "auth.unlock", targetType: "user", targetId: email.slice(0, 120), summary: `Cleared sign-in lock for ${email.slice(0, 120)}` });
  return n;
}

/** After a good attempt: forget the account counter and give back the IP attempt. */
async function clearHit(accountKey: string, ipKey: string | null): Promise<void> {
  const db = getDb();
  await db.login_attempts.deleteMany({ where: { key: accountKey } });
  if (ipKey) await db.login_attempts.updateMany({ where: { key: ipKey, failures: { gt: 0 } }, data: { failures: { decrement: 1 } } });
}

async function purgeOld(db: Db, now: number): Promise<void> {
  await db.login_attempts.deleteMany({ where: { locked_until: { lt: BigInt(now) }, window_start: { lt: BigInt(now - WINDOW_MS) } } });
  await db.sessions.deleteMany({ where: { expires_at: { lt: BigInt(now) } } });
}

/** `ip` is "local" when the real client address is unknown (no trusted proxy). Then only the account limit applies. */
const ipKeyOf = (ip: string) => (ip && ip !== "local" ? `ip:${ip}` : null);

export async function login(emailInput: string, password: string, ip: string): Promise<SessionUser> {
  const email = emailInput.trim().toLowerCase().slice(0, 200);
  if (password.length > MAX_PASSWORD_LEN) throw badRequest("Password is too long.");
  // The lock is per email AND address, so a stranger guessing from elsewhere cannot lock the owner out. It ends by itself after LOCK_MS.
  const accountKey = `acct:${email}|${ip || "local"}`;
  const ipKey = ipKeyOf(ip);
  const okAccount = await hit(accountKey, MAX_PER_ACCOUNT);
  const okIp = ipKey ? await hit(ipKey, MAX_PER_IP) : true;
  if (!okAccount || !okIp) {
    if (await mayAuditLogin()) await audit({ ip, actorEmail: EMAIL_RE.test(email) ? email : "(invalid)", action: "auth.login_blocked", summary: "Sign-in blocked by rate limit" });
    throw tooMany();
  }

  const db = getDb();
  const u = await db.users.findFirst({ where: { email: { equals: email, mode: "insensitive" } }, include: { role: true } });
  let good = false;
  if (u && !u.disabled) good = await verifyPassword(password, u.password_hash);
  else await dummyVerify(password);
  if (!u || !good) {
    // The typed text is stored only when it looks like an email, so a password typed into the email box never reaches the log.
    if (await mayAuditLogin()) await audit({ ip, actorEmail: EMAIL_RE.test(email) ? email : "(invalid)", action: "auth.login_failed", summary: "Wrong email or password" });
    throw unauthorized("Wrong email or password.");
  }

  await clearHit(accountKey, ipKey);
  const now = Date.now();
  const token = crypto.randomBytes(32).toString("base64url");
  const ua = ((await headers()).get("user-agent") ?? "").slice(0, 200);
  const roleKey = u.role.key;
  const user: SessionUser = {
    id: u.id,
    email: u.email,
    name: u.name,
    roleId: u.role_id,
    roleKey,
    roleName: u.role.name,
    permissions: await loadPermissions(db, u.role_id, roleKey),
  };
  await tx(async (d) => {
    await purgeOld(d, now);
    await d.sessions.create({
      data: { user_id: user.id, token_hash: hmac(token), created_at: BigInt(now), last_seen_at: BigInt(now), expires_at: BigInt(now + ABSOLUTE_MS), user_agent: ua },
    });
    await d.users.update({ where: { id: user.id }, data: { last_login_at: new Date(now) } });
    await audit({ user, ip, action: "auth.login", targetType: "user", targetId: String(user.id), summary: "Signed in" }, d);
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
    await getDb().sessions.deleteMany({ where: { token_hash: s.tokenHash } });
    await audit({ user: s.user, ip, action: "auth.logout", targetType: "user", targetId: String(s.user.id), summary: "Signed out" });
  }
  (await cookies()).delete(cookieName());
}

/** Ends every session of this user on every device (including this one) and clears the cookie. Returns how many sessions ended. */
export async function logoutAll(user: SessionUser, ip: string, summary = "Signed out on every device"): Promise<number> {
  const n = (await getDb().sessions.deleteMany({ where: { user_id: user.id } })).count;
  await audit({ user, ip, action: "auth.logout_all", targetType: "user", targetId: String(user.id), summary: `${summary} (${n} session(s))` });
  (await cookies()).delete(cookieName());
  return n;
}

/** Step-up: the caller types their own password again before a risky change. Limited per user, and failures are logged. */
export async function confirmPassword(user: SessionUser, password: string, ip = "unknown"): Promise<void> {
  if (typeof password !== "string" || password.length < 1 || password.length > MAX_PASSWORD_LEN) throw badRequest("Enter your password.");
  const key = `confirm:${user.id}`;
  if (!(await hit(key, MAX_PER_ACCOUNT))) {
    await audit({ user, ip, action: "auth.confirm_blocked", summary: "Password check blocked by rate limit" });
    throw tooMany();
  }
  const row = await getDb().users.findFirst({ where: { id: user.id, disabled: false }, select: { password_hash: true } });
  const good = row ? await verifyPassword(password, row.password_hash) : false;
  if (!good) {
    await audit({ user, ip, action: "auth.confirm_failed", summary: "Wrong password at a password check" });
    throw forbidden("Your password is not correct.");
  }
  await getDb().login_attempts.deleteMany({ where: { key } });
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
