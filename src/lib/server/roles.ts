import "server-only";
import { getDb, tx } from "./db";
import { audit } from "./audit";
import { revokeUserSessions, type SessionUser } from "./auth";
import { badRequest, conflict, notFound } from "./errors";

export type RoleRow = { id: number; key: string; name: string; description: string; builtin: boolean; permissions: string[]; userCount: number };
export type PermissionRow = { key: string; description: string; group: string };

export const listPermissions = async (): Promise<PermissionRow[]> =>
  (await getDb().permissions.findMany({ orderBy: [{ grp: "asc" }, { key: "asc" }] })).map((r) => ({ key: r.key, description: r.description, group: r.grp }));

export async function listRoles(): Promise<RoleRow[]> {
  const db = getDb();
  const roles = await db.roles.findMany({
    include: { permissions: { select: { permission: true }, orderBy: { permission: "asc" } }, _count: { select: { users: true } } },
    orderBy: [{ builtin: "desc" }, { id: "asc" }],
  });
  return roles.map((r) => ({
    id: r.id,
    key: r.key,
    name: r.name,
    description: r.description,
    builtin: r.builtin,
    userCount: r._count.users,
    permissions: r.permissions.map((p) => p.permission),
  }));
}

async function checkPerms(perms: string[]) {
  const known = new Set((await listPermissions()).map((p) => p.key));
  const bad = perms.filter((p) => !known.has(p));
  if (bad.length) throw badRequest(`Unknown permissions: ${bad.join(", ")}`);
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);

export async function createRole(actor: SessionUser, ip: string, input: { name: string; description: string; permissions: string[] }) {
  await checkPerms(input.permissions);
  const key = slug(input.name);
  if (!key) throw badRequest("Role name needs letters or numbers.");
  return tx(async (db) => {
    if (await db.roles.findUnique({ where: { key }, select: { id: true } })) throw conflict("A role with this name already exists.");
    const { id } = await db.roles.create({ data: { key, name: input.name, description: input.description, builtin: false }, select: { id: true } });
    await db.role_permissions.createMany({ data: [...new Set(input.permissions)].map((permission) => ({ role_id: id, permission })) });
    await audit({ user: actor, ip, action: "roles.create", targetType: "role", targetId: String(id), summary: `Created role ${key}`, after: { name: input.name, permissions: input.permissions } }, db);
    return id;
  });
}

export async function updateRole(actor: SessionUser, ip: string, id: number, input: { name: string; description: string; permissions: string[] }) {
  await checkPerms(input.permissions);
  const before = (await listRoles()).find((x) => x.id === id);
  await tx(async (db) => {
    const r = await db.roles.findUnique({ where: { id }, select: { key: true, builtin: true } });
    if (!r) throw notFound("Role not found.");
    if (r.builtin) throw conflict("Built-in roles cannot be changed. Create a custom role instead.");
    await db.roles.update({ where: { id }, data: { name: input.name, description: input.description } });
    await db.role_permissions.deleteMany({ where: { role_id: id } });
    await db.role_permissions.createMany({ data: [...new Set(input.permissions)].map((permission) => ({ role_id: id, permission })) });
    // Permissions are read per request, but end sessions of affected users so changes apply cleanly.
    for (const u of await db.users.findMany({ where: { role_id: id }, select: { id: true } })) await revokeUserSessions(u.id, db);
    await audit({ user: actor, ip, action: "roles.update", targetType: "role", targetId: String(id), summary: `Updated role ${r.key}`, before: { name: before?.name, permissions: before?.permissions }, after: { name: input.name, permissions: input.permissions } }, db);
  });
}

export async function deleteRole(actor: SessionUser, ip: string, id: number) {
  await tx(async (db) => {
    const r = await db.roles.findUnique({ where: { id }, select: { key: true, builtin: true } });
    if (!r) throw notFound("Role not found.");
    if (r.builtin) throw conflict("Built-in roles cannot be deleted.");
    if ((await db.users.count({ where: { role_id: id } })) > 0) throw conflict("Move its users to another role first.");
    await db.roles.delete({ where: { id } });
    await audit({ user: actor, ip, action: "roles.delete", targetType: "role", targetId: String(id), summary: `Deleted role ${r.key}` }, db);
  });
}
