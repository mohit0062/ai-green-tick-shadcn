import "server-only";
import { getDb, tx } from "./db";
import { audit } from "./audit";
import { revokeUserSessions, type SessionUser } from "./auth";
import { badRequest, conflict, notFound } from "./errors";

export type RoleRow = { id: number; key: string; name: string; description: string; builtin: boolean; permissions: string[]; userCount: number };
export type PermissionRow = { key: string; description: string; group: string };

export const listPermissions = (): PermissionRow[] =>
  getDb()
    .prepare("SELECT key, description, grp FROM permissions ORDER BY grp, key")
    .all()
    .map((r) => ({ key: String(r.key), description: String(r.description), group: String(r.grp) }));

export function listRoles(): RoleRow[] {
  const db = getDb();
  const perms = db.prepare("SELECT role_id, permission FROM role_permissions ORDER BY permission").all();
  return db
    .prepare("SELECT r.id, r.key, r.name, r.description, r.builtin, (SELECT COUNT(*) FROM users u WHERE u.role_id = r.id) AS n FROM roles r ORDER BY r.builtin DESC, r.id")
    .all()
    .map((r) => ({
      id: Number(r.id),
      key: String(r.key),
      name: String(r.name),
      description: String(r.description),
      builtin: !!r.builtin,
      userCount: Number(r.n),
      permissions: perms.filter((p) => Number(p.role_id) === Number(r.id)).map((p) => String(p.permission)),
    }));
}

function checkPerms(perms: string[]) {
  const known = new Set(listPermissions().map((p) => p.key));
  const bad = perms.filter((p) => !known.has(p));
  if (bad.length) throw badRequest(`Unknown permissions: ${bad.join(", ")}`);
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);

export function createRole(actor: SessionUser, ip: string, input: { name: string; description: string; permissions: string[] }) {
  checkPerms(input.permissions);
  const key = slug(input.name);
  if (!key) throw badRequest("Role name needs letters or numbers.");
  return tx((db) => {
    if (db.prepare("SELECT 1 FROM roles WHERE key = ?").get(key)) throw conflict("A role with this name already exists.");
    const id = Number(db.prepare("INSERT INTO roles (key, name, description, builtin) VALUES (?,?,?,0)").run(key, input.name, input.description).lastInsertRowid);
    const ins = db.prepare("INSERT INTO role_permissions (role_id, permission) VALUES (?,?)");
    for (const p of new Set(input.permissions)) ins.run(id, p);
    audit({ user: actor, ip, action: "roles.create", targetType: "role", targetId: String(id), summary: `Created role ${key}`, after: { name: input.name, permissions: input.permissions } }, db);
    return id;
  });
}

export function updateRole(actor: SessionUser, ip: string, id: number, input: { name: string; description: string; permissions: string[] }) {
  checkPerms(input.permissions);
  return tx((db) => {
    const r = db.prepare("SELECT key, name, builtin FROM roles WHERE id = ?").get(id);
    if (!r) throw notFound("Role not found.");
    if (r.builtin) throw conflict("Built-in roles cannot be changed. Create a custom role instead.");
    const before = listRoles().find((x) => x.id === id)!;
    db.prepare("UPDATE roles SET name = ?, description = ? WHERE id = ?").run(input.name, input.description, id);
    db.prepare("DELETE FROM role_permissions WHERE role_id = ?").run(id);
    const ins = db.prepare("INSERT INTO role_permissions (role_id, permission) VALUES (?,?)");
    for (const p of new Set(input.permissions)) ins.run(id, p);
    // Permissions are read per request, but end sessions of affected users so changes apply cleanly.
    for (const u of db.prepare("SELECT id FROM users WHERE role_id = ?").all(id)) revokeUserSessions(Number(u.id), db);
    audit({ user: actor, ip, action: "roles.update", targetType: "role", targetId: String(id), summary: `Updated role ${r.key}`, before: { name: before.name, permissions: before.permissions }, after: { name: input.name, permissions: input.permissions } }, db);
  });
}

export function deleteRole(actor: SessionUser, ip: string, id: number) {
  tx((db) => {
    const r = db.prepare("SELECT key, builtin FROM roles WHERE id = ?").get(id);
    if (!r) throw notFound("Role not found.");
    if (r.builtin) throw conflict("Built-in roles cannot be deleted.");
    if (Number(db.prepare("SELECT COUNT(*) AS n FROM users WHERE role_id = ?").get(id)!.n) > 0) throw conflict("Move its users to another role first.");
    db.prepare("DELETE FROM roles WHERE id = ?").run(id);
    audit({ user: actor, ip, action: "roles.delete", targetType: "role", targetId: String(id), summary: `Deleted role ${r.key}` }, db);
  });
}
