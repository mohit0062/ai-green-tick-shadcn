// PostgreSQL backups: one folder per backup = db.dump (pg_dump custom format) + uploads.tar.gz + manifest.json.
// Plain JS, no shell: shared by the Backups page (service.ts) and scripts/backup-pg.mjs, backup-verify.mjs, restore-pg.mjs.
// The database password never goes on a command line: runPg passes it in PGPASSWORD (see core.mjs).
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { NAME_RE, backupsDir, runPg, stamp } from "./core.mjs";

export { NAME_RE, runPg };
export const DUMP = "db.dump";
export const UPLOADS_TAR = "uploads.tar.gz";
export const MANIFEST = "manifest.json";

/** Where backups live: BACKUP_DIR, or <data dir>/backups-pg. */
export const pgBackupRoot = (dataDir) => (process.env.BACKUP_DIR ? path.resolve(process.env.BACKUP_DIR) : path.join(path.dirname(backupsDir(dataDir)), "backups-pg"));

/** A URL without its password, for messages. */
export const redact = (url) => {
  try {
    const u = new URL(url);
    return `${u.protocol}//${u.username ? u.username + "@" : ""}${u.host}${u.pathname}`;
  } catch {
    return "(invalid url)";
  }
};

export const sha256File = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");

/** execFile as a promise; returns stdout. */
export function run(bin, args) {
  return new Promise((resolve, reject) => {
    execFile(bin, args, { maxBuffer: 64 * 1024 * 1024 }, (err, out, stderr) => {
      if (err) reject(new Error(`${path.basename(bin)} failed: ${String(stderr || err.message).split("\n")[0].slice(0, 200)}`));
      else resolve(String(out));
    });
  });
}

/** Exact row count of every table in the public schema: { table: n }. */
export async function rowCounts(url) {
  const c = new pg.Client({ connectionString: url });
  await c.connect();
  try {
    const t = await c.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename");
    const out = {};
    for (const { tablename } of t.rows) {
      if (!/^[a-z_0-9]+$/i.test(tablename)) continue; // identifiers here come from the catalog; this only guards the quoting below
      out[tablename] = Number((await c.query(`SELECT count(*) AS n FROM "${tablename}"`)).rows[0].n);
    }
    return out;
  } finally {
    await c.end();
  }
}

/** Compares two count maps. Returns a list of differences (empty = equal). `ignore` lists tables that may differ. */
export function diffCounts(a, b, ignore = []) {
  const bad = [];
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (ignore.includes(k)) continue;
    if (a[k] !== b[k]) bad.push(`${k}: ${a[k] ?? "missing"} vs ${b[k] ?? "missing"}`);
  }
  return bad;
}

/** Resolves a backup argument: a folder name under the backup root, or a path to a backup folder. */
export function resolveBackup(arg, backupDir) {
  const dir = NAME_RE.test(arg) ? path.join(backupDir, arg) : path.resolve(arg);
  if (!fs.existsSync(path.join(dir, MANIFEST))) throw new Error(`No backup found at ${dir} (manifest.json missing).`);
  return dir;
}

/** File names inside a tar.gz, read with `tar -tzf`. Throws if any entry is absolute or climbs out with "..". */
export async function listTar(file) {
  const names = (await run("tar", ["-tzf", file])).split("\n").filter(Boolean);
  for (const n of names) {
    if (n.startsWith("/") || n.split("/").includes("..")) throw new Error(`Unsafe path inside ${path.basename(file)}: ${n.slice(0, 80)}`);
  }
  return names;
}

/** Checks one backup folder: file hashes, pg_restore --list, tar listing. Returns { ok, problems[], manifest, tocEntries }. */
export async function verifyFiles(dir) {
  const problems = [];
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, MANIFEST), "utf8"));
  for (const [file, want] of Object.entries(manifest.files ?? {})) {
    const p = path.join(dir, file);
    if (!fs.existsSync(p)) problems.push(`${file} is missing`);
    else if (sha256File(p) !== want.sha256) problems.push(`${file} does not match its checksum`);
  }
  let tocEntries = 0;
  try {
    tocEntries = (await runPg("pg_restore", ["--list", path.join(dir, DUMP)], process.env.DATABASE_URL || "postgresql://x@localhost/x")).split("\n").filter((l) => l && !l.startsWith(";")).length;
    if (tocEntries === 0) problems.push("pg_restore --list found no entries");
  } catch (e) {
    problems.push(e.message);
  }
  if (manifest.files?.[UPLOADS_TAR]) {
    try {
      await listTar(path.join(dir, UPLOADS_TAR));
    } catch (e) {
      problems.push(e.message);
    }
  }
  return { ok: problems.length === 0, problems, manifest, tocEntries };
}

/**
 * Makes one backup folder <root>/<name>: dump, uploads archive, manifest. Verifies it; a half-made backup is deleted.
 * Throws with code EEXIST when a backup of that second exists (no overwrite).
 * @returns {Promise<{ dir: string, manifest: Record<string, any> }>}
 */
export async function createPgBackup({ url, dataDir, root, offsite = null, name = stamp() }) {
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  const dir = path.join(root, name);
  fs.mkdirSync(dir, { mode: 0o700 });
  try {
    const counts = await rowCounts(url);
    await runPg("pg_dump", ["--format=custom", "--no-owner", "--no-privileges", `--file=${path.join(dir, DUMP)}`], url);
    const files = { [DUMP]: null };
    const up = path.join(dataDir, "uploads");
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
    return { dir, manifest };
  } catch (e) {
    fs.rmSync(dir, { recursive: true, force: true });
    throw e;
  }
}

/** Backup folder names under root that have a manifest, newest first (the name is a UTC timestamp). */
export function listPgBackupNames(root) {
  try {
    return fs
      .readdirSync(root)
      .filter((n) => /^\d{8}-\d{6}$/.test(n) && fs.existsSync(path.join(root, n, MANIFEST)))
      .sort()
      .reverse();
  } catch {
    return [];
  }
}

/** Reads and parses manifest.json of a backup, or null when it is missing or broken. */
export function readManifest(root, name) {
  if (!/^\d{8}-\d{6}$/.test(name)) return null;
  try {
    const dir = path.join(root, name);
    if (fs.lstatSync(dir).isSymbolicLink()) return null;
    const m = JSON.parse(fs.readFileSync(path.join(dir, MANIFEST), "utf8"));
    return m && m.name === name ? m : null;
  } catch {
    return null;
  }
}

/** Deletes old backups: all but the newest `keepCount`, and (when keepDays > 0) those older than that. The newest is never removed. Returns the names removed. */
export function prunePgBackups(root, keepCount, keepDays = 0) {
  const cutoff = keepDays > 0 ? Date.now() - keepDays * 86_400_000 : 0;
  const removed = [];
  listPgBackupNames(root).forEach((n, i) => {
    if (i === 0) return;
    const created = Date.parse(readManifest(root, n)?.createdAt ?? "");
    if (i >= keepCount || (cutoff && created < cutoff)) {
      fs.rmSync(path.join(root, n), { recursive: true });
      removed.push(n);
    }
  });
  return removed;
}
