import "server-only";
import type { DatabaseSync } from "node:sqlite";
import { openDatabase } from "./core/open.mjs";

const g = globalThis as unknown as { __aisDb?: DatabaseSync };

/** One handle per process (cached on globalThis so dev hot reload does not leak handles). Throws if the DB cannot be opened. */
export function getDb(): DatabaseSync {
  if (!g.__aisDb) g.__aisDb = openDatabase();
  return g.__aisDb;
}

/** Run `fn` in an IMMEDIATE transaction; rolls back on throw. */
export function tx<T>(fn: (db: DatabaseSync) => T): T {
  const db = getDb();
  db.exec("BEGIN IMMEDIATE");
  try {
    const out = fn(db);
    db.exec("COMMIT");
    return out;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export const nowIso = () => new Date().toISOString();
