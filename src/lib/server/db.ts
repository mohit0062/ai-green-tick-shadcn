import "server-only";
import type { Prisma, PrismaClient } from "@prisma/client";
import { getPrisma } from "./core/prisma.mjs";

/** Either the client or the handle inside a transaction. Functions that can run in both take this. */
export type Db = PrismaClient | Prisma.TransactionClient;

/** The shared client (one connection pool per process). Throws if DATABASE_URL is missing or invalid. */
export function getDb(): PrismaClient {
  return getPrisma() as PrismaClient;
}

/** Every transaction takes this lock first, so write transactions run one at a time (as SQLite BEGIN IMMEDIATE did).
 *  The count-then-insert caps and the slug checks depend on it. shortcut: one global lock; split it per table if writes ever queue up. */
const WRITE_LOCK = 7_265_001;

/** Run `fn` in a transaction; rolls back on throw. `fn` may await. */
export function tx<T>(fn: (db: Prisma.TransactionClient) => Promise<T>): Promise<T> {
  return getDb().$transaction(
    async (t) => {
      await t.$executeRaw`SELECT pg_advisory_xact_lock(${WRITE_LOCK})`;
      return fn(t);
    },
    { maxWait: 10_000, timeout: 30_000 },
  );
}

export const nowIso = () => new Date().toISOString();

/** timestamptz -> the ISO text the rest of the app has always used. */
export const iso = (d: Date | null | undefined): string | null => (d ? d.toISOString() : null);
