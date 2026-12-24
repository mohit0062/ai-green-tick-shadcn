// Plain JS on purpose: the Next.js server and the CLI scripts (scripts/*.mjs) share this file.
// One PrismaClient per process, with a pg connection pool (through the Prisma driver adapter).
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z
    .string({ error: "DATABASE_URL is not set. Put it in .env.local (see .env.example)." })
    .regex(/^postgres(ql)?:\/\//, "DATABASE_URL must start with postgresql://"),
  /** Most connections in the pool. */
  DATABASE_POOL_MAX: z.coerce.number().int().min(1).max(100).default(10),
});

/** Checked when the database is first used, never at import or build time, so `next build` needs no database. */
export function dbEnv(env = process.env) {
  const r = envSchema.safeParse(env);
  if (!r.success) throw new Error(r.error.issues.map((i) => i.message).join("; "));
  return r.data;
}

/** A new client. Scripts call this and `$disconnect()` at the end; the server uses getPrisma(). */
export function createPrisma(url) {
  const e = dbEnv(url ? { DATABASE_URL: url } : process.env);
  // TimeZone=UTC: the adapter sends Date values without an offset, so a server whose zone is not UTC would store them shifted
  // against SQL now(). Pinning the session zone keeps Prisma-written times and now() on the same clock.
  const adapter = new PrismaPg({ connectionString: e.DATABASE_URL, max: e.DATABASE_POOL_MAX, options: "-c TimeZone=UTC" });
  return new PrismaClient({ adapter });
}

const g = globalThis;

/** One client per process, cached on globalThis so dev hot reload does not open a new pool each time. */
export function getPrisma() {
  if (!g.__aisPrisma) g.__aisPrisma = createPrisma();
  return g.__aisPrisma;
}
