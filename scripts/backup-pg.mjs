#!/usr/bin/env node
// Backup of the PostgreSQL database and the uploads folder. Safe while the server runs (pg_dump takes a consistent snapshot).
//   node scripts/backup-pg.mjs            makes backups/<YYYYMMDD-HHMMSS>/{db.dump, uploads.tar.gz, manifest.json}, then prunes old ones
//   node scripts/backup-pg.mjs --no-prune
// Settings (environment or .env.local):
//   DATABASE_URL            required
//   BACKUP_DIR              where backups go. Default: <ADMIN_DATA_DIR or ./data>/backups-pg
//   BACKUP_RETENTION_COUNT  keep this many newest backups. Default 14
//   BACKUP_RETENTION_DAYS   also delete backups older than this many days. Default 0 (off)
//   BACKUP_OFFSITE_TARGET   where YOU copy backups to (for example s3://bucket/ais or user@host:/backups). Only recorded and checked
//                           for shape. This script never uploads anything anywhere.
//   PG_DUMP_BIN             full path of pg_dump when it is not on PATH
// Exit code 0 only when the dump, the uploads archive and the manifest were written and verified.
import fs from "node:fs";
import path from "node:path";
import { dataDir } from "../src/lib/server/core/paths.mjs";
import { DUMP, UPLOADS_TAR, createPgBackup, pgBackupRoot, prunePgBackups } from "./lib/backup-lib.mjs";

if (!process.env.DATABASE_URL && fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
const die = (m) => {
  console.error(m);
  process.exit(1);
};
const url = process.env.DATABASE_URL;
if (!url) die("DATABASE_URL is not set.");
const intEnv = (name, def) => {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return def;
  if (!/^\d+$/.test(raw)) die(`${name} must be a whole number.`);
  return Number(raw);
};
const keepCount = intEnv("BACKUP_RETENTION_COUNT", 14);
const keepDays = intEnv("BACKUP_RETENTION_DAYS", 0);
if (keepCount < 1) die("BACKUP_RETENTION_COUNT must be at least 1.");
const offsite = process.env.BACKUP_OFFSITE_TARGET?.trim() || null;
if (offsite && !/^(s3:\/\/[^\s]+|[A-Za-z0-9_.-]+@[A-Za-z0-9_.-]+:[^\s]+|\/[^\s]+|[a-z][a-z0-9+.-]*:\/\/[^\s]+)$/.test(offsite)) die("BACKUP_OFFSITE_TARGET does not look like a destination.");

const root = pgBackupRoot(dataDir());
let name;
let manifest;
try {
  ({ manifest } = await createPgBackup({ url, dataDir: dataDir(), root, offsite }));
  name = manifest.name;
  const files = manifest.files;
  const counts = manifest.rowCounts;
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log(`Backup ${name}: ${Object.keys(counts).length} tables, ${total} rows, dump ${files[DUMP].bytes} bytes, uploads ${files[UPLOADS_TAR]?.bytes ?? "none"}.`);
  console.log(`Folder: ${path.join(root, name)}`);
  if (offsite) console.log(`Offsite target is set (${offsite}). Nothing was uploaded: copy the folder there yourself.`);
} catch (e) {
  die(e.code === "EEXIST" ? "A backup with this timestamp exists. Wait a second." : `Backup failed: ${e instanceof Error ? e.message : "error"}`);
}

if (!process.argv.includes("--no-prune")) {
  const removed = prunePgBackups(root, keepCount, keepDays);
  if (removed.length) console.log(`Retention: removed ${removed.length} old backup(s): ${removed.join(", ")}`);
}
