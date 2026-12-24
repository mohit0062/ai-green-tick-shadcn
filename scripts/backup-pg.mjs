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
import { backupsDir, stamp } from "../src/lib/server/backup/core.mjs";
import { DUMP, MANIFEST, UPLOADS_TAR, redact, rowCounts, run, runPg, sha256File, verifyFiles } from "./lib/backup-lib.mjs";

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

const root = process.env.BACKUP_DIR ? path.resolve(process.env.BACKUP_DIR) : path.join(path.dirname(backupsDir(dataDir())), "backups-pg");
fs.mkdirSync(root, { recursive: true, mode: 0o700 });
const name = stamp();
const dir = path.join(root, name);
try {
  fs.mkdirSync(dir, { mode: 0o700 }); // fails if a backup with this second exists: no overwrite
} catch (e) {
  die(e.code === "EEXIST" ? "A backup with this timestamp exists. Wait a second." : `Cannot create ${dir}: ${e.message}`);
}

try {
  const counts = await rowCounts(url);
  await runPg("pg_dump", ["--format=custom", "--no-owner", "--no-privileges", `--file=${path.join(dir, DUMP)}`], url);
  const files = { [DUMP]: null };
  const up = path.join(dataDir(), "uploads");
  if (fs.existsSync(up) && fs.lstatSync(up).isDirectory()) {
    await run("tar", ["-czf", path.join(dir, UPLOADS_TAR), "-C", path.dirname(up), path.basename(up)]);
    files[UPLOADS_TAR] = null;
  }
  for (const f of Object.keys(files)) {
    fs.chmodSync(path.join(dir, f), 0o600);
    files[f] = { bytes: fs.statSync(path.join(dir, f)).size, sha256: sha256File(path.join(dir, f)) };
  }
  const manifest = { name, createdAt: new Date().toISOString(), database: redact(url), rowCounts: counts, files, offsite: offsite ? { target: offsite, uploaded: false } : null };
  fs.writeFileSync(path.join(dir, MANIFEST), JSON.stringify(manifest, null, 2), { mode: 0o600 });
  const v = await verifyFiles(dir);
  if (!v.ok) throw new Error(`Backup did not verify: ${v.problems.join("; ")}`);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log(`Backup ${name}: ${Object.keys(counts).length} tables, ${total} rows, dump ${files[DUMP].bytes} bytes, uploads ${files[UPLOADS_TAR]?.bytes ?? "none"}.`);
  console.log(`Folder: ${dir}`);
  if (offsite) console.log(`Offsite target is set (${offsite}). Nothing was uploaded: copy the folder there yourself.`);
} catch (e) {
  fs.rmSync(dir, { recursive: true, force: true }); // a half-made backup is never left behind
  die(`Backup failed: ${e instanceof Error ? e.message : "error"}`);
}

if (!process.argv.includes("--no-prune")) {
  const all = fs
    .readdirSync(root)
    .filter((n) => /^\d{8}-\d{6}$/.test(n) && fs.existsSync(path.join(root, n, MANIFEST)))
    .sort()
    .reverse(); // newest first (the name is a UTC timestamp)
  const cutoff = keepDays > 0 ? Date.now() - keepDays * 86_400_000 : 0;
  const removed = [];
  all.forEach((n, i) => {
    if (i === 0) return; // the newest is never removed
    const created = Date.parse(JSON.parse(fs.readFileSync(path.join(root, n, MANIFEST), "utf8")).createdAt);
    if (i >= keepCount || (cutoff && created < cutoff)) {
      fs.rmSync(path.join(root, n), { recursive: true });
      removed.push(n);
    }
  });
  if (removed.length) console.log(`Retention: removed ${removed.length} old backup(s): ${removed.join(", ")}`);
}
