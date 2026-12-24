#!/usr/bin/env node
// Restore the database (and uploads) from a backup made by the Backups page. Offline only: STOP THE SERVER FIRST.
//   node scripts/restore-db.mjs <backup-name> --check                       checks the backup, changes nothing
//   node scripts/restore-db.mjs <backup-name> --confirm-server-stopped      restores
// <backup-name> is a folder name under ADMIN_DATA_DIR/backups (for example 20261223-101500). Not a path.
// Needs DATABASE_URL and the PostgreSQL client tools (pg_dump, pg_restore; set PG_DUMP_BIN / PG_RESTORE_BIN if they are not on PATH).
// Steps: pg_restore --list must read the dump, pre-restore backup of what is there now, pg_restore --clean into the database,
// replace uploads, delete ALL sessions (everybody signs in again).
// Backups made by the old SQLite build (app.db) are not restorable here: keep using branch admin-integration for those.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { dataDir } from "../src/lib/server/core/paths.mjs";
import { createPrisma } from "../src/lib/server/core/prisma.mjs";
import { DUMP_FILE, NAME_RE, backupsDir, copyTree, createBackupFiles, readMeta, runPg, stamp } from "../src/lib/server/backup/core.mjs";

if (!process.env.DATABASE_URL && fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith("--"));
const checkOnly = args.includes("--check");
const confirmed = args.includes("--confirm-server-stopped");
const die = (m) => {
  console.error(m);
  process.exit(1);
};
if (!name || !NAME_RE.test(name)) die("Usage: node scripts/restore-db.mjs <backup-name> [--check | --confirm-server-stopped]\n<backup-name> looks like 20261223-101500.");
if (!checkOnly && !confirmed) die("Refusing: stop the server, then add --confirm-server-stopped (or use --check to only look).");
if (!process.env.DATABASE_URL) die("DATABASE_URL is not set.");

const dir = dataDir();
const meta = readMeta(dir, name);
if (!meta) die(`No complete backup named ${name} in ${backupsDir(dir)}.`);
const dump = path.join(backupsDir(dir), name, DUMP_FILE);

try {
  await runPg("pg_restore", ["--list", dump]); // fails when the file is damaged or not a pg_dump archive
  if (checkOnly) {
    console.log(`OK: backup ${name} can be read by pg_restore. Nothing was changed.`);
    process.exit(0);
  }

  const pre = await createBackupFiles(dir, `${stamp()}-pre-restore`, null);
  console.log(`Pre-restore backup: ${pre.name}`);

  // Host, port, user and password reach pg_restore through the PG* variables (see pgEnv), so the URL is not on the command line.
  const dbName = decodeURIComponent(new URL(process.env.DATABASE_URL).pathname.slice(1));
  await runPg("pg_restore", ["--clean", "--if-exists", "--no-owner", "--single-transaction", `--dbname=${dbName}`, dump]);

  // Uploads: replace with the copy in the backup (the old folder is in the pre-restore backup).
  const up = path.join(dir, "uploads");
  const src = path.join(backupsDir(dir), name, "uploads");
  const stage = path.join(dir, `.uploads-new-${crypto.randomBytes(6).toString("hex")}`);
  const old = path.join(dir, `.uploads-old-${crypto.randomBytes(6).toString("hex")}`);
  if (fs.existsSync(src)) copyTree(src, stage);
  if (fs.existsSync(up)) fs.renameSync(up, old);
  if (fs.existsSync(stage)) fs.renameSync(stage, up);
  fs.rmSync(old, { recursive: true, force: true });

  // Old sessions belong to the old database. Delete all of them.
  const db = createPrisma();
  try {
    const n = (await db.sessions.deleteMany()).count;
    await db.audit_log.create({
      data: { action: "backups.restore", target_type: "backup", target_id: name, summary: `Database restored from backup ${name} (command line). ${n} session(s) deleted.`, ip: "cli" },
    });
  } finally {
    await db.$disconnect();
  }
  console.log(`Restored from ${name}. All sessions were deleted. Start the server again.`);
} catch (e) {
  die(`Not restored: ${e instanceof Error ? e.message : "failed"}`);
}
