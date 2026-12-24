#!/usr/bin/env node
// Backup scripts test: backup-pg -> backup-verify -> restore-pg into a SEPARATE fresh database, counts compared; plus failure cases.
//   DATABASE_URL=postgresql://ais@127.0.0.1:55432/<test db> node scripts/tests/backup.mjs     (needs pg_dump / pg_restore 17 on PATH,
//   or ~/.local/pgsql/17/bin). Uses its own temp data folder. Creates and drops the database <test db>_rt.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import pg from "pg";

let pass = 0;
let fail = 0;
const t = (name, cond, extra = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}${cond ? "" : "  " + String(extra).slice(0, 300)}`);
};

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (point it at the throwaway test database).");
const pgBin = path.join(os.homedir(), ".local", "pgsql", "17", "bin");
const PATH = fs.existsSync(pgBin) ? `${pgBin}${path.delimiter}${process.env.PATH}` : process.env.PATH;
const data = fs.mkdtempSync(path.join(os.tmpdir(), "ais-bk-test-"));
fs.mkdirSync(path.join(data, "uploads"));
fs.writeFileSync(path.join(data, "uploads", "one.png"), "png-bytes");
fs.writeFileSync(path.join(data, "uploads", "two.webp"), "webp-bytes");
const env = { ...process.env, PATH, ADMIN_DATA_DIR: data, BACKUP_DIR: path.join(data, "bk"), BACKUP_RETENTION_COUNT: "2" };
const node = (script, args, extra = {}) => spawnSync(process.execPath, [script, ...args], { env: { ...env, ...extra }, encoding: "utf8" });

const u = new URL(url);
const rtName = `${decodeURIComponent(u.pathname.slice(1))}_rt`.slice(0, 60);
const rtUrl = `${u.protocol}//${u.username ? u.username + (u.password ? ":" + u.password : "") + "@" : ""}${u.host}/${rtName}`;
const admin = new pg.Client({ connectionString: `${u.protocol}//${u.username ? u.username + (u.password ? ":" + u.password : "") + "@" : ""}${u.host}/postgres` });
await admin.connect();
await admin.query(`DROP DATABASE IF EXISTS "${rtName}" WITH (FORCE)`);
await admin.query(`CREATE DATABASE "${rtName}"`);

try {
  // backup
  const b = node("scripts/backup-pg.mjs", []);
  t("backup exits 0", b.status === 0, b.stderr);
  t("backup output has no password", !/PGPASSWORD|:[^@/]+@/.test(b.stdout));
  const names = () => fs.readdirSync(env.BACKUP_DIR).filter((n) => /^\d{8}-\d{6}$/.test(n)).sort();
  const name = names()[0];
  const dir = path.join(env.BACKUP_DIR, name);
  t("backup has dump, uploads archive and manifest", ["db.dump", "uploads.tar.gz", "manifest.json"].every((f) => fs.existsSync(path.join(dir, f))));
  t("backup files are private (0600)", (fs.statSync(path.join(dir, "db.dump")).mode & 0o077) === 0);

  // verify
  const v = node("scripts/backup-verify.mjs", [name, "--compare-db", url]);
  t("verify: OK against the source database", v.status === 0 && /RESULT: OK/.test(v.stdout), v.stdout + v.stderr);

  // restore into a separate fresh database
  const up = path.join(data, "restored-uploads");
  const dry = node("scripts/restore-pg.mjs", [name, "--target-url", rtUrl, "--uploads-dir", up]);
  t("restore without --confirm changes nothing", dry.status === 0 && /Dry run/.test(dry.stdout) && !fs.existsSync(up));
  const r = node("scripts/restore-pg.mjs", [name, "--target-url", rtUrl, "--uploads-dir", up, "--confirm"]);
  t("restore into a fresh database: counts equal", r.status === 0 && /RESULT: OK/.test(r.stdout), r.stdout + r.stderr);
  t("restored uploads are the same files", fs.readFileSync(path.join(up, "one.png"), "utf8") === "png-bytes" && fs.readFileSync(path.join(up, "two.webp"), "utf8") === "webp-bytes");
  const v2 = node("scripts/backup-verify.mjs", [name, "--compare-db", rtUrl]);
  t("verify: restored database matches the manifest", v2.status === 0, v2.stdout);

  // guards
  const liveRefused = node("scripts/restore-pg.mjs", [name, "--target-url", url, "--confirm"]);
  t("restore refuses the live database without --live", liveRefused.status !== 0 && /live database/.test(liveRefused.stderr));
  const notEmpty = node("scripts/restore-pg.mjs", [name, "--target-url", rtUrl, "--uploads-dir", up, "--confirm"]);
  t("restore refuses a non-empty uploads folder", notEmpty.status !== 0 && /not empty/.test(notEmpty.stderr));
  await new Promise((res) => setTimeout(res, 1100)); // backup folder names have 1 s resolution; the app refuses a second backup in the same second
  const off = node("scripts/backup-pg.mjs", ["--no-prune"], { BACKUP_OFFSITE_TARGET: "s3://example-bucket/ais" });
  t("offsite target is recorded, nothing uploaded", off.status === 0 && /Nothing was uploaded/.test(off.stdout));
  const badOff = node("scripts/backup-pg.mjs", [], { BACKUP_OFFSITE_TARGET: "not a target" });
  t("a malformed offsite target is refused", badOff.status !== 0);

  // retention: keep 2
  await new Promise((res) => setTimeout(res, 1100));
  node("scripts/backup-pg.mjs", []);
  t("retention keeps BACKUP_RETENTION_COUNT newest", names().length === 2 && !names().includes(name), names().join(","));

  // damaged backups are caught
  const last = names().at(-1);
  const ld = path.join(env.BACKUP_DIR, last);
  fs.appendFileSync(path.join(ld, "db.dump"), "x");
  const bad = node("scripts/backup-verify.mjs", [last]);
  t("verify: a changed dump fails the checksum", bad.status !== 0 && /checksum/.test(bad.stdout));
  const badRestore = node("scripts/restore-pg.mjs", [last, "--target-url", rtUrl, "--confirm"]);
  t("restore refuses a backup that does not verify", badRestore.status !== 0 && /does not verify/.test(badRestore.stderr));
  fs.writeFileSync(path.join(ld, "db.dump"), "not a dump");
  const m = JSON.parse(fs.readFileSync(path.join(ld, "manifest.json"), "utf8"));
  m.files["db.dump"].sha256 = (await import("node:crypto")).createHash("sha256").update("not a dump").digest("hex");
  fs.writeFileSync(path.join(ld, "manifest.json"), JSON.stringify(m));
  const notDump = node("scripts/backup-verify.mjs", [last]);
  t("verify: pg_restore --list rejects a file that is not a dump", notDump.status !== 0 && /pg_restore failed/.test(notDump.stdout));
} finally {
  await admin.query(`DROP DATABASE IF EXISTS "${rtName}" WITH (FORCE)`);
  await admin.end();
  fs.rmSync(data, { recursive: true, force: true });
}
console.log(`\nSUMMARY: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
