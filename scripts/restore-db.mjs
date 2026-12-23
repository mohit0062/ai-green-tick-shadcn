#!/usr/bin/env node
// Restore the database (and uploads) from a backup made by the Backups page. Offline only: STOP THE SERVER FIRST.
//   node scripts/restore-db.mjs <backup-name> --check                       checks the backup, changes nothing
//   node scripts/restore-db.mjs <backup-name> --confirm-server-stopped      restores
// <backup-name> is a folder name under ADMIN_DATA_DIR/backups (for example 20261223-101500). Not a path.
// Steps: copy to a temp file, integrity_check = ok, only migrations this build knows, at least one active super admin,
// pre-restore backup of what is there now, swap, replace uploads, delete ALL sessions (everybody signs in again).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { dataDir } from "../src/lib/server/core/open.mjs";
import { migrationsDir } from "../src/lib/server/core/migrate.mjs";
import { NAME_RE, backupsDir, copyTree, createBackupFiles, readMeta, stamp } from "../src/lib/server/backup/core.mjs";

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

const dir = dataDir();
const meta = readMeta(dir, name);
if (!meta) die(`No complete backup named ${name} in ${backupsDir(dir)}.`);
const live = path.join(dir, "app.db");
const tmp = path.join(dir, `.restore-${crypto.randomBytes(6).toString("hex")}.db`);
const rmTmp = () => {
  for (const s of ["", "-wal", "-shm", "-journal"]) fs.rmSync(tmp + s, { force: true });
};

try {
  fs.copyFileSync(path.join(backupsDir(dir), name, "app.db"), tmp, fs.constants.COPYFILE_EXCL);
  fs.chmodSync(tmp, 0o600);
  const t = new DatabaseSync(tmp);
  try {
    const ic = t.prepare("PRAGMA integrity_check").all();
    if (ic.length !== 1 || Object.values(ic[0])[0] !== "ok") throw new Error("integrity_check did not return ok. The backup is damaged.");
    const hasMig = t.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='schema_migrations'").get();
    if (!hasMig) throw new Error("The backup has no schema_migrations table. It is not one of ours.");
    const known = new Set(fs.readdirSync(migrationsDir()).filter((f) => /^\d{3}_[a-z0-9_]+\.sql$/.test(f)));
    const unknown = t.prepare("SELECT id FROM schema_migrations").all().map((r) => String(r.id)).filter((id) => !known.has(id));
    if (unknown.length) throw new Error(`The backup has migrations this build does not know: ${unknown.join(", ")}.`);
    const admins = t.prepare("SELECT COUNT(*) n FROM users u JOIN roles r ON r.id = u.role_id WHERE r.key = 'super_admin' AND u.disabled = 0").get();
    if (!admins || Number(admins.n) < 1) throw new Error("The backup has no active super admin. Restoring it would lock everyone out.");
  } finally {
    t.close();
  }
  if (checkOnly) {
    console.log(`OK: backup ${name} passes all checks. Nothing was changed.`);
    rmTmp();
    process.exit(0);
  }

  // Pre-restore backup of what is there now.
  if (fs.existsSync(live)) {
    const cur = new DatabaseSync(live);
    try {
      cur.exec("PRAGMA busy_timeout = 2000");
      cur.exec("PRAGMA wal_checkpoint(TRUNCATE)");
      const pre = createBackupFiles(cur, dir, `${stamp()}-pre-restore`, null);
      console.log(`Pre-restore backup: ${pre.name}`);
    } finally {
      cur.close();
    }
  }

  // Swap the database file (same folder, so the rename is atomic). Old WAL/SHM files belong to the old database.
  for (const s of ["-wal", "-shm", "-journal"]) fs.rmSync(live + s, { force: true });
  fs.renameSync(tmp, live);
  for (const s of ["-wal", "-shm", "-journal"]) fs.rmSync(tmp + s, { force: true });
  fs.chmodSync(live, 0o600);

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
  const db = new DatabaseSync(live);
  try {
    db.exec("PRAGMA busy_timeout = 5000");
    const n = db.prepare("DELETE FROM sessions").run().changes;
    db.prepare("INSERT INTO audit_log (action, target_type, target_id, summary, ip) VALUES (?,?,?,?,?)").run(
      "backups.restore",
      "backup",
      name,
      `Database restored from backup ${name} (command line). ${n} session(s) deleted.`,
      "cli",
    );
  } finally {
    db.close();
  }
  console.log(`Restored from ${name}. All sessions were deleted. Start the server again.`);
} catch (e) {
  rmTmp();
  die(`Not restored: ${e instanceof Error ? e.message : "failed"}`);
}
