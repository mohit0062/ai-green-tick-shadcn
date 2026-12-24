#!/usr/bin/env node
// Checks a backup made by scripts/backup-pg.mjs. Changes nothing.
//   node scripts/backup-verify.mjs <name-or-folder>                       checksums, pg_restore --list, tar listing
//   node scripts/backup-verify.mjs <name-or-folder> --compare-db <url>    also: row counts of that database must equal the manifest
// <name> is a folder under BACKUP_DIR (same default as backup-pg.mjs). Exit code 0 only when every check passes.
import fs from "node:fs";
import path from "node:path";
import { dataDir } from "../src/lib/server/core/paths.mjs";
import { backupsDir } from "../src/lib/server/backup/core.mjs";
import { diffCounts, redact, resolveBackup, rowCounts, verifyFiles } from "./lib/backup-lib.mjs";

if (!process.env.DATABASE_URL && fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
const args = process.argv.slice(2);
const arg = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--compare-db");
const ci = args.indexOf("--compare-db");
const compareUrl = ci >= 0 ? args[ci + 1] : null;
const die = (m) => {
  console.error(m);
  process.exit(1);
};
if (!arg || (ci >= 0 && !compareUrl)) die("Usage: node scripts/backup-verify.mjs <name-or-folder> [--compare-db <postgresql-url>]");
const root = process.env.BACKUP_DIR ? path.resolve(process.env.BACKUP_DIR) : path.join(path.dirname(backupsDir(dataDir())), "backups-pg");

try {
  const dir = resolveBackup(arg, root);
  const v = await verifyFiles(dir);
  console.log(`Files: ${v.ok ? "OK" : "PROBLEMS"} (${Object.keys(v.manifest.files).join(", ")}; pg_restore lists ${v.tocEntries} entries)`);
  for (const p of v.problems) console.log(`  - ${p}`);
  let ok = v.ok;
  if (compareUrl) {
    const live = await rowCounts(compareUrl);
    const bad = diffCounts(v.manifest.rowCounts, live);
    const tables = Object.keys(v.manifest.rowCounts).length;
    console.log(`Row counts vs ${redact(compareUrl)}: ${bad.length ? "DIFFERENT" : `equal (${tables} tables)`}`);
    for (const b of bad) console.log(`  - ${b}`);
    if (bad.length) ok = false;
  }
  console.log(ok ? "RESULT: OK" : "RESULT: FAILED");
  process.exit(ok ? 0 : 1);
} catch (e) {
  die(`RESULT: FAILED (${e instanceof Error ? e.message : "error"})`);
}
