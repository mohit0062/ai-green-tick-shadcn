// Plain JS on purpose: the CLI scripts (scripts/*.mjs) and the Next.js server share this file.
import fs from "node:fs";
import path from "node:path";

/** Apply db/migrations/NNN_name.sql files that are not applied yet. Each runs in one transaction. */
export function migrate(db, dir = migrationsDir()) {
  db.exec(
    "CREATE TABLE IF NOT EXISTS schema_migrations (id TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))",
  );
  const done = new Set(db.prepare("SELECT id FROM schema_migrations").all().map((r) => r.id));
  const files = fs
    .readdirSync(/*turbopackIgnore: true*/ dir)
    .filter((f) => /^\d{3}_[a-z0-9_]+\.sql$/.test(f))
    .sort();
  const applied = [];
  for (const f of files) {
    if (done.has(f)) continue;
    const sql = fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, f), "utf8");
    db.exec("BEGIN IMMEDIATE");
    try {
      // Another process may have applied this file while we waited for the lock.
      if (db.prepare("SELECT 1 FROM schema_migrations WHERE id = ?").get(f)) {
        db.exec("ROLLBACK");
        continue;
      }
      db.exec(sql);
      db.prepare("INSERT INTO schema_migrations (id) VALUES (?)").run(f);
      db.exec("COMMIT");
      applied.push(f);
    } catch (e) {
      db.exec("ROLLBACK");
      throw new Error(`Migration ${f} failed: ${e instanceof Error ? e.message : e}`);
    }
  }
  return applied;
}

export function migrationsDir() {
  return process.env.ADMIN_MIGRATIONS_DIR || path.join(process.cwd(), "db", "migrations");
}
