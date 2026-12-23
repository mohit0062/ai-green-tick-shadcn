import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { migrate } from "./migrate.mjs";

/** Data directory: ADMIN_DATA_DIR (default ./data). Gitignored. */
export function dataDir() {
  return path.resolve(/*turbopackIgnore: true*/ process.env.ADMIN_DATA_DIR || "data");
}

/** Open (and migrate) the app database. WAL + busy_timeout so `next build` and `next start` can share it. */
export function openDatabase(file = path.join(dataDir(), "app.db")) {
  fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout = 5000"); // first, so the WAL switch below waits for a lock instead of failing at once
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA foreign_keys = ON");
  db.exec("PRAGMA synchronous = NORMAL");
  try {
    fs.chmodSync(/*turbopackIgnore: true*/ file, 0o600);
  } catch {}
  migrate(db);
  return db;
}
