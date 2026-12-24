import "server-only";
import { getDb, tx } from "./db";
import { audit } from "./audit";
import { assertMayGrant, assertMaySetRole, loadPermissions, revokeUserSessions, type SessionUser } from "./auth";
import { badRequest, conflict, forbidden, notFound } from "./errors";
import { checkPasswordStrength, hashPassword } from "./core/password.mjs";

export type UserRow = {
  id: number;
  email: string;
  name: string;
  roleId: number;
  roleKey: string;
  roleName: string;
  disabled: boolean;
  createdAt: string;
  lastLoginAt: string | null;
};

const SELECT = `SELECT u.id, u.email, u.name, u.role_id, r.key AS role_key, r.name AS role_name, u.disabled, u.created_at, u.last_login_at
  FROM users u JOIN roles r ON r.id = u.role_id`;
const map = (r: Record<string, unknown>): UserRow => ({
  id: Number(r.id),
  email: String(r.email),
  name: String(r.name),
  roleId: Number(r.role_id),
  roleKey: String(r.role_key),
  roleName: String(r.role_name),
  disabled: !!r.disabled,
  createdAt: String(r.created_at),
  lastLoginAt: (r.last_login_at as string) ?? null,
});

export const listUsers = (): UserRow[] => getDb().prepare(`${SELECT} ORDER BY u.id`).all().map(map);

function activeSuperAdmins(db = getDb()): number {
  return Number(
    db.prepare("SELECT COUNT(*) AS n FROM users u JOIN roles r ON r.id = u.role_id WHERE r.key = 'super_admin' AND u.disabled = 0").get()!.n,
  );
}

export async function createUser(actor: SessionUser, ip: string, input: { email: string; name: string; password: string; roleId: number }) {
  const weak = checkPasswordStrength(input.password);
  if (weak) throw badRequest(weak, [{ path: "password", message: weak }]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) throw badRequest("Enter a valid email.", [{ path: "email", message: "Invalid email." }]);
  const hash = await hashPassword(input.password);
  return tx((db) => {
    const role = db.prepare("SELECT key FROM roles WHERE id = ?").get(input.roleId);
    if (!role) throw badRequest("Unknown role.");
    assertMaySetRole(actor, String(role.key));
    assertMayGrant(actor, [...loadPermissions(db, input.roleId, String(role.key))]);
    if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(input.email.toLowerCase())) throw conflict("A user with this email already exists.");
    const r = db
      .prepare("INSERT INTO users (email, name, password_hash, role_id) VALUES (?,?,?,?)")
      .run(input.email.toLowerCase(), input.name, hash, input.roleId);
    const id = Number(r.lastInsertRowid);
    const u = map(db.prepare(`${SELECT} WHERE u.id = ?`).get(id)!);
    audit({ user: actor, ip, action: "users.create", targetType: "user", targetId: String(id), summary: `Created ${u.email} (${u.roleName})`, after: { email: u.email, name: u.name, role: u.roleKey } }, db);
    return u;
  });
}

export async function updateUser(
  actor: SessionUser,
  ip: string,
  id: number,
  patch: { name?: string; roleId?: number; disabled?: boolean; password?: string },
) {
  let hash: string | undefined;
  if (patch.password !== undefined) {
    const weak = checkPasswordStrength(patch.password);
    if (weak) throw badRequest(weak, [{ path: "password", message: weak }]);
    hash = await hashPassword(patch.password);
  }
  return tx((db) => {
    const row = db.prepare(`${SELECT} WHERE u.id = ?`).get(id);
    if (!row) throw notFound("User not found.");
    const before = map(row);
    assertMaySetRole(actor, before.roleKey); // only a super admin may change a super admin account
    // Changing, disabling or resetting an account needs every permission that account's role holds.
    assertMayGrant(actor, [...loadPermissions(db, before.roleId, before.roleKey)]);
    if (patch.roleId !== undefined && patch.roleId !== before.roleId && id === actor.id) throw forbidden("You cannot change your own role.");
    if (patch.disabled === true && id === actor.id) throw forbidden("You cannot disable your own account.");
    const isSuper = before.roleKey === "super_admin" && !before.disabled;
    let newRoleKey = before.roleKey;
    if (patch.roleId !== undefined) {
      const role = db.prepare("SELECT key FROM roles WHERE id = ?").get(patch.roleId);
      if (!role) throw badRequest("Unknown role.");
      newRoleKey = String(role.key);
      assertMaySetRole(actor, newRoleKey);
      assertMayGrant(actor, [...loadPermissions(db, patch.roleId, newRoleKey)]);
    }
    const willBeSuper = newRoleKey === "super_admin" && !(patch.disabled ?? before.disabled);
    // The last active super admin can be neither disabled nor demoted.
    if (isSuper && !willBeSuper && activeSuperAdmins(db) <= 1) throw conflict("You cannot disable or demote the last super admin.");

    db.prepare("UPDATE users SET name = ?, role_id = ?, disabled = ?, updated_at = ? WHERE id = ?").run(
      patch.name ?? before.name,
      patch.roleId ?? before.roleId,
      (patch.disabled ?? before.disabled) ? 1 : 0,
      new Date().toISOString(),
      id,
    );
    if (hash) db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hash, id);
    // Role change, disable or password reset ends every session of that user.
    if (hash || patch.roleId !== undefined || patch.disabled) revokeUserSessions(id, db);
    const after = map(db.prepare(`${SELECT} WHERE u.id = ?`).get(id)!);
    const parts: string[] = [];
    if (after.roleKey !== before.roleKey) parts.push(`role ${before.roleKey} -> ${after.roleKey}`);
    if (after.disabled !== before.disabled) parts.push(after.disabled ? "disabled" : "enabled");
    if (after.name !== before.name) parts.push("name changed");
    if (hash) parts.push("password reset");
    audit(
      { user: actor, ip, action: hash ? "users.reset_password" : "users.update", targetType: "user", targetId: String(id), summary: `${after.email}: ${parts.join(", ") || "no changes"}`,
        before: { name: before.name, role: before.roleKey, disabled: before.disabled }, after: { name: after.name, role: after.roleKey, disabled: after.disabled } },
      db,
    );
    return after;
  });
}
