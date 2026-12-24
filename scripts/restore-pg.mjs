#!/usr/bin/env node
// Restores a backup made by scripts/backup-pg.mjs into a database YOU name. Offline tool: stop the app first when the target is the live database.
//   node scripts/restore-pg.mjs <name-or-folder> --target-url <postgresql-url> [--uploads-dir <folder>] [--confirm]
// Without --confirm it only verifies the backup and says what it would do.
// - The target database must already exist (createdb). Its tables are replaced (pg_restore --clean --if-exists, one transaction).
// - Uploads are unpacked into --uploads-dir, which must not exist or must be empty. Nothing is overwritten there.
// - If the target is the same database as DATABASE_URL (the live one), you must also pass --live. Make a fresh backup first.
// - After the restore, row counts of the target are compared with the manifest. Sessions are NOT cleared here: for the live database
//   use scripts/restore-db.mjs, which also deletes sessions and writes an audit row.
import fs from "node:fs";
import path from "node:path";
import { dataDir } from "../src/lib/server/core/paths.mjs";
import { backupsDir } from "../src/lib/server/backup/core.mjs";
import { DUMP, UPLOADS_TAR, diffCounts, listTar, redact, resolveBackup, rowCounts, run, runPg, verifyFiles } from "./lib/backup-lib.mjs";

if (!process.env.DATABASE_URL && fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
const args = process.argv.slice(2);
const val = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : null;
};
const arg = args.find((a, i) => !a.startsWith("--") && !["--target-url", "--uploads-dir"].includes(args[i - 1]));
const target = val("--target-url");
const uploadsDir = val("--uploads-dir");
const confirm = args.includes("--confirm");
const live = args.includes("--live");
const die = (m) => {
  console.error(m);
  process.exit(1);
};
if (!arg || !target) die("Usage: node scripts/restore-pg.mjs <name-or-folder> --target-url <postgresql-url> [--uploads-dir <folder>] [--confirm] [--live]");
if (!/^postgres(ql)?:\/\//.test(target)) die("--target-url must start with postgresql://");

const dbOf = (u) => {
  const x = new URL(u);
  return `${x.hostname}:${x.port || 5432}${x.pathname}`;
};
if (process.env.DATABASE_URL && dbOf(process.env.DATABASE_URL) === dbOf(target) && !live) die("The target is the live database (DATABASE_URL). Add --live only after you made a fresh backup and stopped the app.");

const root = process.env.BACKUP_DIR ? path.resolve(process.env.BACKUP_DIR) : path.join(path.dirname(backupsDir(dataDir())), "backups-pg");
try {
  const dir = resolveBackup(arg, root);
  const v = await verifyFiles(dir);
  if (!v.ok) die(`Backup does not verify, nothing was changed:\n  - ${v.problems.join("\n  - ")}`);
  const hasUploads = !!v.manifest.files[UPLOADS_TAR];
  if (uploadsDir && fs.existsSync(uploadsDir) && fs.readdirSync(uploadsDir).length) die(`${uploadsDir} is not empty. Nothing was changed.`);
  console.log(`Backup ${v.manifest.name} verified. Target: ${redact(target)}${uploadsDir && hasUploads ? `, uploads to ${uploadsDir}` : ""}.`);
  if (!confirm) {
    console.log("Dry run: nothing changed. Add --confirm to restore.");
    process.exit(0);
  }
  const dbName = decodeURIComponent(new URL(target).pathname.slice(1));
  await runPg("pg_restore", ["--clean", "--if-exists", "--no-owner", "--single-transaction", `--dbname=${dbName}`, path.join(dir, DUMP)], target);
  if (uploadsDir && hasUploads) {
    await listTar(path.join(dir, UPLOADS_TAR)); // refuses absolute or ".." entries
    fs.mkdirSync(uploadsDir, { recursive: true, mode: 0o700 });
    await run("tar", ["-xzf", path.join(dir, UPLOADS_TAR), "-C", uploadsDir, "--strip-components=1"]);
  }
  const bad = diffCounts(v.manifest.rowCounts, await rowCounts(target));
  console.log(`Row counts after restore: ${bad.length ? "DIFFERENT" : `equal (${Object.keys(v.manifest.rowCounts).length} tables)`}`);
  for (const b of bad) console.log(`  - ${b}`);
  console.log(bad.length ? "RESULT: RESTORED BUT COUNTS DIFFER" : "RESULT: OK");
  process.exit(bad.length ? 1 : 0);
} catch (e) {
  die(`Not restored: ${e instanceof Error ? e.message : "error"}`);
}
