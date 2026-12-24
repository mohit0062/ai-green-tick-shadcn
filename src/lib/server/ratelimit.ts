import "server-only";
import { getDb } from "./db";
import { tooMany } from "./errors";

/**
 * Fixed-window request counter kept in the database (table login_attempts, keys start with "rl:"). No Redis.
 * One atomic INSERT ... ON CONFLICT per call, outside the global write lock, so it is cheap and safe under parallel requests.
 * Old rows are removed by the sweep in auth.ts (hit / purgeOld), which deletes every row whose window has passed.
 * shortcut: fixed window (a burst at a window edge can reach 2x the limit). Move to a sliding window if that matters.
 */
const WINDOW_MS = 60_000;

const num = (name: string, fallback: number): number => {
  const n = Number(process.env[name]);
  return Number.isInteger(n) && n > 0 ? n : fallback;
};

/** Requests per minute for one visitor address on public routes (forms, login). All visitors share "local" without ADMIN_TRUST_PROXY. */
export const publicLimit = () => num("API_RATE_PUBLIC_PER_MIN", 120);
/** Requests per minute for one signed-in user. */
export const userLimit = () => num("API_RATE_USER_PER_MIN", 600);

/** Counts one request for `key`. Returns false when the minute's limit is passed. A database error lets the request through (and is logged). */
export async function allow(key: string, max: number): Promise<boolean> {
  const now = BigInt(Date.now());
  const old = now - BigInt(WINDOW_MS);
  try {
    const rows = await getDb().$queryRaw<{ failures: number }[]>`
      INSERT INTO login_attempts (key, failures, window_start, locked_until)
      VALUES (${key}, 1, ${now}, 0)
      ON CONFLICT (key) DO UPDATE SET
        failures = CASE WHEN login_attempts.window_start < ${old} THEN 1 ELSE login_attempts.failures + 1 END,
        window_start = CASE WHEN login_attempts.window_start < ${old} THEN ${now} ELSE login_attempts.window_start END
      RETURNING failures`;
    return Number(rows[0]?.failures ?? 1) <= max;
  } catch (e) {
    console.error("[ratelimit] check failed, request allowed:", e instanceof Error ? e.message : "error");
    return true;
  }
}

/** Throws 429 when `key` is over its limit. */
export async function limit(key: string, max: number): Promise<void> {
  if (!(await allow(key, max))) throw tooMany("Too many requests. Slow down and try again in a minute.");
}
