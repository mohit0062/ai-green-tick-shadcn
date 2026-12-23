// Plain JS on purpose: the server code, scripts/restore-db.mjs and scripts/tests/d.mjs share this file.
// No child process, no shell. A backup = VACUUM INTO snapshot of the DB + a copy of uploads/ (regular files only).
import fs from "node:fs";
import path from "node:path";

export const KEEP_LAST = 10;
/** Names are made by the server: YYYYMMDD-HHMMSS, optionally with a fixed suffix. The client never sends a name or a path. */
export const NAME_RE = /^\d{8}-\d{6}(-pre-restore)?$/;

export const backupsDir = (dataDir) => path.join(dataDir, "backups");
export const stamp = (d = new Date()) => {
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}`;
};

/** Copies regular files only (no symlinks, no special files). Dirs 0700, files 0600. Returns counts. */
export function copyTree(src, dest) {
  let files = 0;
  let bytes = 0;
  fs.mkdirSync(dest, { recursive: true, mode: 0o700 });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dest, e.name);
    if (e.isSymbolicLink()) continue;
    if (e.isDirectory()) {
      const r = copyTree(s, d);
      files += r.files;
      bytes += r.bytes;
    } else if (e.isFile()) {
      fs.copyFileSync(s, d, fs.constants.COPYFILE_EXCL);
      fs.chmodSync(d, 0o600);
      files++;
      bytes += fs.statSync(d).size;
    }
  }
  return { files, bytes };
}

/**
 * Writes backups/<name>/{app.db, uploads/, meta.json}. `db` is an open DatabaseSync of the live DB.
 * Fails (does not overwrite) if the folder already exists.
 * @param {import("node:sqlite").DatabaseSync} db
 * @param {string} dataDir
 * @param {string} name
 * @param {number | null} [by]
 */
export function createBackupFiles(db, dataDir, name, by = null) {
  if (!NAME_RE.test(name)) throw new Error("Bad backup name.");
  const root = backupsDir(dataDir);
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  fs.chmodSync(root, 0o700);
  const dir = path.join(root, name);
  fs.mkdirSync(dir, { mode: 0o700 }); // throws EEXIST if taken
  try {
    const file = path.join(dir, "app.db");
    db.prepare("VACUUM INTO ?").run(file);
    fs.chmodSync(file, 0o600);
    const up = path.join(dataDir, "uploads");
    let u = { files: 0, bytes: 0 };
    if (fs.existsSync(up) && fs.lstatSync(up).isDirectory()) u = copyTree(up, path.join(dir, "uploads"));
    const meta = { name, createdAt: new Date().toISOString(), createdBy: by, dbBytes: fs.statSync(file).size, uploadFiles: u.files, uploadBytes: u.bytes };
    fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify(meta), { mode: 0o600 });
    return meta;
  } catch (e) {
    fs.rmSync(dir, { recursive: true, force: true });
    throw e;
  }
}

/** Reads meta.json of a backup folder, or null when the folder is not a complete backup. */
export function readMeta(dataDir, name) {
  if (!NAME_RE.test(name)) return null;
  const dir = path.join(backupsDir(dataDir), name);
  try {
    if (fs.lstatSync(dir).isSymbolicLink() || !fs.lstatSync(path.join(dir, "app.db")).isFile()) return null;
    const m = JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"));
    return m && m.name === name ? m : null;
  } catch {
    return null;
  }
}

/** Removes one backup folder. Refuses a symlink. */
export function removeBackupFiles(dataDir, name) {
  if (!NAME_RE.test(name)) throw new Error("Bad backup name.");
  const dir = path.join(backupsDir(dataDir), name);
  if (!fs.existsSync(dir)) return;
  if (fs.lstatSync(dir).isSymbolicLink()) throw new Error("Refusing to delete a symlink.");
  fs.rmSync(dir, { recursive: true });
}
