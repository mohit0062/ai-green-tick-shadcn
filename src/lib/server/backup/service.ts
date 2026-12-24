import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getDb, iso } from "../db";
import { audit } from "../audit";
import { dataDir } from "../core/paths.mjs";
import { confirmPassword, type SessionUser } from "../auth";
import { HttpError, conflict, forbidden, notFound } from "../errors";
import { DUMP_FILE, KEEP_LAST, NAME_RE, backupsDir, createBackupFiles, readMeta, removeBackupFiles, stamp } from "./core.mjs";

export type BackupRow = { id: number; name: string; createdAt: string; dbBytes: number; uploadFiles: number; uploadBytes: number; preRestore: boolean; filesPresent: boolean };

/** Super admin only. The permission is checked by route(); the role key is checked here, so a custom role cannot be given this. */
export function assertBackupAccess(user: SessionUser): void {
  if (user.roleKey !== "super_admin") throw forbidden("Only a super admin can manage backups.");
}

/** Adds folders that exist on disk but not in the table (for example the pre-restore backup the CLI makes). */
async function syncFromDisk(): Promise<void> {
  const db = getDb();
  const dir = backupsDir(dataDir());
  let names: string[] = [];
  try {
    names = fs.readdirSync(dir);
  } catch {
    return;
  }
  for (const name of names) {
    if (await db.backups.findUnique({ where: { name }, select: { id: true } })) continue;
    const m = readMeta(dataDir(), name);
    if (!m) continue;
    const when = new Date(String(m.createdAt ?? ""));
    await db.backups.createMany({
      data: [
        {
          name,
          created_at: Number.isNaN(when.getTime()) ? new Date() : when,
          db_bytes: Number(m.dbBytes) || 0,
          upload_files: Number(m.uploadFiles) || 0,
          upload_bytes: Number(m.uploadBytes) || 0,
        },
      ],
      skipDuplicates: true,
    });
  }
}

export async function listBackups(): Promise<BackupRow[]> {
  await syncFromDisk();
  const rows = await getDb().backups.findMany({ orderBy: { id: "desc" } });
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    createdAt: iso(r.created_at)!,
    dbBytes: r.db_bytes,
    uploadFiles: r.upload_files,
    uploadBytes: r.upload_bytes,
    preRestore: r.name.endsWith("-pre-restore"),
    filesPresent: readMeta(dataDir(), r.name) !== null,
  }));
}

async function rowById(id: number): Promise<{ id: number; name: string }> {
  const r = await getDb().backups.findUnique({ where: { id }, select: { id: true, name: true } });
  if (!r || !NAME_RE.test(r.name)) throw notFound("Backup not found.");
  return r;
}

export async function createBackup(user: SessionUser, ip: string): Promise<BackupRow> {
  const db = getDb();
  const name = stamp();
  let meta;
  try {
    meta = await createBackupFiles(dataDir(), name, user.id);
  } catch (e) {
    if ((e as NodeJS.ErrnoException)?.code === "EEXIST") throw conflict("A backup was just made. Wait a second and try again.");
    throw e;
  }
  const r = await db.backups.create({
    data: { name, created_at: new Date(meta.createdAt), created_by: user.id, db_bytes: meta.dbBytes, upload_files: meta.uploadFiles, upload_bytes: meta.uploadBytes },
    select: { id: true },
  });
  await audit({ user, ip, action: "backups.create", targetType: "backup", targetId: name, summary: `Backup ${name} created`, after: { name, uploadFiles: meta.uploadFiles } });
  // Keep the last KEEP_LAST regular backups. Pre-restore backups are only removed by hand.
  const old = await db.backups.findMany({ where: { NOT: { name: { endsWith: "-pre-restore" } } }, orderBy: { id: "desc" }, skip: KEEP_LAST, select: { id: true, name: true } });
  for (const o of old) {
    removeBackupFiles(dataDir(), o.name);
    await db.backups.deleteMany({ where: { id: o.id } });
    await audit({ user, ip, action: "backups.prune", targetType: "backup", targetId: o.name, summary: `Backup ${o.name} removed (keep last ${KEEP_LAST})` });
  }
  return { id: r.id, name, createdAt: meta.createdAt, dbBytes: meta.dbBytes, uploadFiles: meta.uploadFiles, uploadBytes: meta.uploadBytes, preRestore: false, filesPresent: true };
}

/** The database dump of a backup, as a download. Step-up password required. Uploads stay in the backup folder on the server. */
export async function downloadBackup(user: SessionUser, ip: string, id: number, password: string): Promise<Response> {
  await confirmPassword(user, password, ip);
  const b = await rowById(id);
  if (!readMeta(dataDir(), b.name)) throw notFound("The backup files are missing.");
  const file = path.join(backupsDir(dataDir()), b.name, DUMP_FILE);
  const data = fs.readFileSync(file);
  await audit({ user, ip, action: "backups.download", targetType: "backup", targetId: b.name, summary: `Backup ${b.name} database downloaded` });
  return new Response(new Uint8Array(data), {
    status: 200,
    headers: {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="ais-backup-${b.name}.dump"`,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function deleteBackup(user: SessionUser, ip: string, id: number, password: string): Promise<void> {
  await confirmPassword(user, password, ip);
  const b = await rowById(id);
  try {
    removeBackupFiles(dataDir(), b.name);
  } catch (e) {
    throw new HttpError(409, e instanceof Error ? e.message : "Could not delete the backup files.");
  }
  await getDb().backups.deleteMany({ where: { id: b.id } });
  await audit({ user, ip, action: "backups.delete", targetType: "backup", targetId: b.name, summary: `Backup ${b.name} deleted` });
}
