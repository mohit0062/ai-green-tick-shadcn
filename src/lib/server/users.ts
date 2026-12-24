import "server-only";
import type { Prisma } from "@prisma/client";
import { getDb, iso, tx, type Db } from "./db";
import { audit } from "./audit";
import { assertMayGrant, assertMaySetRole, confirmPassword, loadPermissions, logoutAll, revokeUserSessions, type SessionUser } from "./auth";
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

const INCLUDE = { role: { select: { key: true, name: true } } } satisfies Prisma.usersInclude;
type DbUser = Prisma.usersGetPayload<{ include: typeof INCLUDE }>;
const map = (r: DbUser): UserRow => ({
  id: r.id,
  email: r.email,
  name: r.name,
  roleId: r.role_id,
  roleKey: r.role.key,
  roleName: r.role.name,
  disabled: r.disabled,
  createdAt: iso(r.created_at)!,
  lastLoginAt: iso(r.last_login_at),
});

export const listUsers = async (): Promise<UserRow[]> => (await getDb().users.findMany({ include: INCLUDE, orderBy: { id: "asc" } })).map(map);

const activeSuperAdmins = (db: Db): Promise<number> => db.users.count({ where: { disabled: false, role: { key: "super_admin" } } });

export async function createUser(actor: SessionUser, ip: string, input: { email: string; name: string; password: string; roleId: number }) {
  const weak = checkPasswordStrength(input.password);
  if (weak) throw badRequest(weak, [{ path: "password", message: weak }]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) throw badRequest("Enter a valid email.", [{ path: "email", message: "Invalid email." }]);
  const hash = await hashPassword(input.password);
  return tx(async (db) => {
    const role = await db.roles.findUnique({ where: { id: input.roleId }, select: { key: true } });
    if (!role) throw badRequest("Unknown role.");
    assertMaySetRole(actor, role.key);
    assertMayGrant(actor, [...(await loadPermissions(db, input.roleId, role.key))]);
    if (await db.users.findFirst({ where: { email: { equals: input.email, mode: "insensitive" } }, select: { id: true } })) throw conflict("A user with this email already exists.");
    const created = await db.users.create({ data: { email: input.email.toLowerCase(), name: input.name, password_hash: hash, role_id: input.roleId }, include: INCLUDE });
    const u = map(created);
    await audit({ user: actor, ip, action: "users.create", targetType: "user", targetId: String(u.id), summary: `Created ${u.email} (${u.roleName})`, after: { email: u.email, name: u.name, role: u.roleKey } }, db);
    return u;
  });
}

/** Own password change: current password is checked first (rate limited), the new one must be strong and different. All sessions end. */
export async function changeOwnPassword(actor: SessionUser, ip: string, current: string, next: string): Promise<void> {
  await confirmPassword(actor, current, ip);
  const weak = checkPasswordStrength(next);
  if (weak) throw badRequest(weak, [{ path: "newPassword", message: weak }]);
  if (next === current) throw badRequest("The new password must be different.", [{ path: "newPassword", message: "Must be different." }]);
  const hash = await hashPassword(next);
  await tx(async (db) => {
    await db.users.update({ where: { id: actor.id }, data: { password_hash: hash, updated_at: new Date() } });
    await audit({ user: actor, ip, action: "users.change_password", targetType: "user", targetId: String(actor.id), summary: `${actor.email}: password changed` }, db);
  });
  await logoutAll(actor, ip, "Signed out after password change");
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
  return tx(async (db) => {
    const row = await db.users.findUnique({ where: { id }, include: INCLUDE });
    if (!row) throw notFound("User not found.");
    const before = map(row);
    assertMaySetRole(actor, before.roleKey); // only a super admin may change a super admin account
    // Changing, disabling or resetting an account needs every permission that account's role holds.
    assertMayGrant(actor, [...(await loadPermissions(db, before.roleId, before.roleKey))]);
    if (patch.roleId !== undefined && patch.roleId !== before.roleId && id === actor.id) throw forbidden("You cannot change your own role.");
    if (patch.disabled === true && id === actor.id) throw forbidden("You cannot disable your own account.");
    const isSuper = before.roleKey === "super_admin" && !before.disabled;
    let newRoleKey = before.roleKey;
    if (patch.roleId !== undefined) {
      const role = await db.roles.findUnique({ where: { id: patch.roleId }, select: { key: true } });
      if (!role) throw badRequest("Unknown role.");
      newRoleKey = role.key;
      assertMaySetRole(actor, newRoleKey);
      assertMayGrant(actor, [...(await loadPermissions(db, patch.roleId, newRoleKey))]);
    }
    const willBeSuper = newRoleKey === "super_admin" && !(patch.disabled ?? before.disabled);
    // The last active super admin can be neither disabled nor demoted.
    if (isSuper && !willBeSuper && (await activeSuperAdmins(db)) <= 1) throw conflict("You cannot disable or demote the last super admin.");

    await db.users.update({
      where: { id },
      data: {
        name: patch.name ?? before.name,
        role_id: patch.roleId ?? before.roleId,
        disabled: patch.disabled ?? before.disabled,
        updated_at: new Date(),
        ...(hash ? { password_hash: hash } : {}),
      },
    });
    // Role change, disable or password reset ends every session of that user.
    if (hash || patch.roleId !== undefined || patch.disabled) await revokeUserSessions(id, db);
    const after = map((await db.users.findUnique({ where: { id }, include: INCLUDE }))!);
    const parts: string[] = [];
    if (after.roleKey !== before.roleKey) parts.push(`role ${before.roleKey} -> ${after.roleKey}`);
    if (after.disabled !== before.disabled) parts.push(after.disabled ? "disabled" : "enabled");
    if (after.name !== before.name) parts.push("name changed");
    if (hash) parts.push("password reset");
    await audit(
      { user: actor, ip, action: hash ? "users.reset_password" : "users.update", targetType: "user", targetId: String(id), summary: `${after.email}: ${parts.join(", ") || "no changes"}`,
        before: { name: before.name, role: before.roleKey, disabled: before.disabled }, after: { name: after.name, role: after.roleKey, disabled: after.disabled } },
      db,
    );
    return after;
  });
}
