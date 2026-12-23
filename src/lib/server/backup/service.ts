import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getDb } from "../db";
import { audit } from "../audit";
import { dataDir } from "../core/open.mjs";
import { confirmPassword, type SessionUser } from "../auth";
import { HttpError, conflict, forbidden, notFound } from "../errors";
import { KEEP_LAST, NAME_RE, backupsDir, createBackupFiles, readMeta, removeBackupFiles, stamp } from "./core.mjs";

export type BackupRow = { id: number; name: string; createdAt: string; dbBytes: number; uploadFiles: number; uploadBytes: number; preRestore: boolean; filesPresent: boolean };

/** Super admin only. The permission is checked by route(); the role key is checked here, so a custom role cannot be given this. */
export function assertBackupAccess(user: SessionUser): void {
  if (user.roleKey !== "super_admin") throw forbidden("Only a super admin can manage backups.");
}

/** Adds folders that exist on disk but not in the table (for example the pre-restore backup the CLI makes). */
function syncFromDisk(): void {
  const db = getDb();
  const dir = backupsDir(dataDir());
  let names: string[] = [];
  try {
    names = fs.readdirSync(dir);
  } catch {
    return;
  }
  for (const name of names) {
    if (db.prepare("SELECT 1 FROM backups WHERE name = ?").get(name)) continue;
    const m = readMeta(dataDir(), name);
    if (!m) continue;
    db.prepare("INSERT OR IGNORE INTO backups (name, created_at, db_bytes, upload_files, upload_bytes) VALUES (?,?,?,?,?)").run(
      name,
      String(m.createdAt ?? new Date().toISOString()),
      Number(m.dbBytes) || 0,
      Number(m.uploadFiles) || 0,
      Number(m.uploadBytes) || 0,
    );
  }
}

export function listBackups(): BackupRow[] {
  syncFromDisk();
  return getDb()
    .prepare("SELECT id, name, created_at, db_bytes, upload_files, upload_bytes FROM backups ORDER BY id DESC")
    .all()
    .map((r) => ({
      id: Number(r.id),
      name: String(r.name),
      createdAt: String(r.created_at),
      dbBytes: Number(r.db_bytes),
      uploadFiles: Number(r.upload_files),
      uploadBytes: Number(r.upload_bytes),
      preRestore: String(r.name).endsWith("-pre-restore"),
      filesPresent: readMeta(dataDir(), String(r.name)) !== null,
    }));
}

function rowById(id: number): { id: number; name: string } {
  const r = getDb().prepare("SELECT id, name FROM backups WHERE id = ?").get(id);
  if (!r || !NAME_RE.test(String(r.name))) throw notFound("Backup not found.");
  return { id: Number(r.id), name: String(r.name) };
}

export function createBackup(user: SessionUser, ip: string): BackupRow {
  const db = getDb();
  const name = stamp();
  let meta;
  try {
    meta = createBackupFiles(db, dataDir(), name, user.id);
  } catch (e) {
    if ((e as NodeJS.ErrnoException)?.code === "EEXIST") throw conflict("A backup was just made. Wait a second and try again.");
    throw e;
  }
  const r = db
    .prepare("INSERT INTO backups (name, created_at, created_by, db_bytes, upload_files, upload_bytes) VALUES (?,?,?,?,?,?)")
    .run(name, meta.createdAt, user.id, meta.dbBytes, meta.uploadFiles, meta.uploadBytes);
  audit({ user, ip, action: "backups.create", targetType: "backup", targetId: name, summary: `Backup ${name} created`, after: { name, uploadFiles: meta.uploadFiles } });
  // Keep the last KEEP_LAST regular backups. Pre-restore backups are only removed by hand.
  const old = db.prepare("SELECT id, name FROM backups WHERE name NOT LIKE '%-pre-restore' ORDER BY id DESC LIMIT -1 OFFSET ?").all(KEEP_LAST);
  for (const o of old) {
    removeBackupFiles(dataDir(), String(o.name));
    db.prepare("DELETE FROM backups WHERE id = ?").run(Number(o.id));
    audit({ user, ip, action: "backups.prune", targetType: "backup", targetId: String(o.name), summary: `Backup ${o.name} removed (keep last ${KEEP_LAST})` });
  }
  return { id: Number(r.lastInsertRowid), name, createdAt: meta.createdAt, dbBytes: meta.dbBytes, uploadFiles: meta.uploadFiles, uploadBytes: meta.uploadBytes, preRestore: false, filesPresent: true };
}

/** The database file of a backup, as a download. Step-up password required. Uploads stay in the backup folder on the server. */
export async function downloadBackup(user: SessionUser, ip: string, id: number, password: string): Promise<Response> {
  await confirmPassword(user, password, ip);
  const b = rowById(id);
  if (!readMeta(dataDir(), b.name)) throw notFound("The backup files are missing.");
  const file = path.join(backupsDir(dataDir()), b.name, "app.db");
  const data = fs.readFileSync(file);
  audit({ user, ip, action: "backups.download", targetType: "backup", targetId: b.name, summary: `Backup ${b.name} database downloaded` });
  return new Response(new Uint8Array(data), {
    status: 200,
    headers: {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="ais-backup-${b.name}.db"`,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function deleteBackup(user: SessionUser, ip: string, id: number, password: string): Promise<void> {
  await confirmPassword(user, password, ip);
  const b = rowById(id);
  try {
    removeBackupFiles(dataDir(), b.name);
  } catch (e) {
    throw new HttpError(409, e instanceof Error ? e.message : "Could not delete the backup files.");
  }
  getDb().prepare("DELETE FROM backups WHERE id = ?").run(b.id);
  audit({ user, ip, action: "backups.delete", targetType: "backup", targetId: b.name, summary: `Backup ${b.name} deleted` });
}
