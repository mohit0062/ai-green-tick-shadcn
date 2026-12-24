import "server-only";
import fs from "node:fs";
import path from "node:path";
import { audit } from "../audit";
import { dataDir } from "../core/paths.mjs";
import { confirmPassword, type SessionUser } from "../auth";
import { conflict, forbidden, notFound } from "../errors";
import { DUMP, NAME_RE, UPLOADS_TAR, createPgBackup, listPgBackupNames, pgBackupRoot, prunePgBackups, readManifest, verifyFiles } from "./pg.mjs";

/** One backup folder made by pg_dump + uploads tar (same format as `npm run backup`). The name is the id. */
export type BackupRow = { name: string; createdAt: string; dbBytes: number; uploadsBytes: number | null; tables: number; rows: number; offsite: string | null };

const root = () => pgBackupRoot(dataDir());
const keepCount = () => {
  const n = Number(process.env.BACKUP_RETENTION_COUNT);
  return Number.isSafeInteger(n) && n >= 1 ? n : 14;
};

/** Super admin only. The permission is checked by route(); the role key is checked here, so a custom role cannot be given this. */
export function assertBackupAccess(user: SessionUser): void {
  if (user.roleKey !== "super_admin") throw forbidden("Only a super admin can manage backups.");
}

function row(name: string): BackupRow | null {
  const m = readManifest(root(), name);
  if (!m) return null;
  const counts = Object.values((m.rowCounts ?? {}) as Record<string, number>);
  return {
    name,
    createdAt: String(m.createdAt),
    dbBytes: Number(m.files?.[DUMP]?.bytes) || 0,
    uploadsBytes: m.files?.[UPLOADS_TAR] ? Number(m.files[UPLOADS_TAR].bytes) || 0 : null,
    tables: counts.length,
    rows: counts.reduce((a, b) => a + b, 0),
    offsite: m.offsite?.target ?? null,
  };
}

export async function listBackups(): Promise<BackupRow[]> {
  return listPgBackupNames(root())
    .map(row)
    .filter((r): r is BackupRow => r !== null);
}

function existing(name: string): string {
  if (!NAME_RE.test(name) || !readManifest(root(), name)) throw notFound("Backup not found.");
  return path.join(root(), name);
}

export async function createBackup(user: SessionUser, ip: string): Promise<BackupRow> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set.");
  let manifest;
  try {
    ({ manifest } = await createPgBackup({ url, dataDir: dataDir(), root: root() }));
  } catch (e) {
    if ((e as NodeJS.ErrnoException)?.code === "EEXIST") throw conflict("A backup was just made. Wait a second and try again.");
    throw e;
  }
  const name = String(manifest.name);
  await audit({ user, ip, action: "backups.create", targetType: "backup", targetId: name, summary: `Backup ${name} created`, after: { name } });
  for (const old of prunePgBackups(root(), keepCount(), 0)) {
    await audit({ user, ip, action: "backups.prune", targetType: "backup", targetId: old, summary: `Backup ${old} removed (keep last ${keepCount()})` });
  }
  return row(name)!;
}

/** Checks files against the manifest, reads the dump with pg_restore --list, lists the uploads archive. Changes nothing. */
export async function verifyBackup(user: SessionUser, ip: string, name: string): Promise<{ ok: boolean; problems: string[]; tocEntries: number }> {
  const v = await verifyFiles(existing(name));
  await audit({ user, ip, action: "backups.verify", targetType: "backup", targetId: name, summary: `Backup ${name} checked: ${v.ok ? "ok" : "problems found"}` });
  return { ok: v.ok, problems: v.problems, tocEntries: v.tocEntries };
}

/** One file of a backup as a download: the database dump or the uploads archive. Step-up password required. */
export async function downloadBackup(user: SessionUser, ip: string, name: string, which: "db" | "uploads", password: string): Promise<Response> {
  await confirmPassword(user, password, ip);
  const dir = existing(name);
  const file = which === "db" ? DUMP : UPLOADS_TAR;
  const p = path.join(dir, file);
  if (!fs.existsSync(p)) throw notFound("This backup has no uploads archive.");
  const data = fs.readFileSync(p);
  await audit({ user, ip, action: "backups.download", targetType: "backup", targetId: name, summary: `Backup ${name} ${which === "db" ? "database" : "uploads"} downloaded` });
  return new Response(new Uint8Array(data), {
    status: 200,
    headers: {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename="ais-backup-${name}-${file}"`,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function deleteBackup(user: SessionUser, ip: string, name: string, password: string): Promise<void> {
  await confirmPassword(user, password, ip);
  const dir = existing(name);
  if (fs.lstatSync(dir).isSymbolicLink()) throw conflict("Refusing to delete a symlink.");
  fs.rmSync(dir, { recursive: true });
  await audit({ user, ip, action: "backups.delete", targetType: "backup", targetId: name, summary: `Backup ${name} deleted` });
}
