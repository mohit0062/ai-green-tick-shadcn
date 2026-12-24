import "server-only";
import { getDb, iso, type Db } from "./db";

/** The actor is always a signed-in user object from the server. The email stored is that user's own email, never text from the request. */
export type AuditInput = {
  user?: { id: number; email: string } | null;
  /** Only for events with no signed-in user (a failed login). The caller must pass a checked value. */
  actorEmail?: string;
  ip: string;
  action: string;
  targetType?: string;
  targetId?: string;
  summary: string;
  before?: unknown;
  after?: unknown;
};

export type AuditRow = {
  id: number;
  at: string;
  user_id: number | null;
  user_email: string | null;
  action: string;
  target_type: string | null;
  target_id: string | null;
  summary: string;
  before_json: string | null;
  after_json: string | null;
  ip: string | null;
};

const SECRET_KEY = /pass|secret|token|hash|csrf/i;
const MAX_JSON = 20_000;

/** JSON for the log: secret-looking keys are masked and the text is capped. */
function pack(x: unknown): string | null {
  if (x === undefined || x === null) return null;
  let s: string;
  try {
    s = JSON.stringify(x, (k, val) => (k && SECRET_KEY.test(k) ? "[hidden]" : val)) ?? "";
  } catch {
    return null;
  }
  return s.length > MAX_JSON ? s.slice(0, MAX_JSON) + "...[cut]" : s;
}

/** Appends one row. Pass `db` to write inside the caller's transaction so the row commits (or rolls back) with the change. */
export async function audit(a: AuditInput, db: Db = getDb()): Promise<void> {
  await db.audit_log.create({
    data: {
      user_id: a.user?.id ?? null,
      user_email: (a.user?.email ?? a.actorEmail ?? null)?.slice(0, 200) ?? null,
      action: a.action.slice(0, 80),
      target_type: a.targetType ?? null,
      target_id: a.targetId?.slice(0, 120) ?? null,
      summary: a.summary.slice(0, 500),
      before_json: pack(a.before),
      after_json: pack(a.after),
      ip: a.ip.slice(0, 64),
    },
  });
}

/** Short text like "3 fields changed: title, intro, chips". */
export function diffSummary(before: unknown, after: unknown): string {
  const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
  if (!isObj(before) && !isObj(after)) return before === after ? "no change" : "changed";
  const b = isObj(before) ? before : {};
  const a = isObj(after) ? after : {};
  const keys = [...new Set([...Object.keys(b), ...Object.keys(a)])];
  const changed = keys.filter((k) => JSON.stringify(b[k]) !== JSON.stringify(a[k]));
  if (!changed.length) return "no field changed";
  const shown = changed.slice(0, 6).join(", ") + (changed.length > 6 ? ", ..." : "");
  return `${changed.length} field${changed.length === 1 ? "" : "s"} changed: ${shown}`;
}

export async function listAudit(opts: { before?: number; action?: string; limit?: number } = {}): Promise<AuditRow[]> {
  const limit = Math.min(Math.max(Math.trunc(opts.limit ?? 50), 1), 200);
  // The action is a bound value; startsWith escapes LIKE wildcards, and they are removed here as before.
  const action = opts.action?.replace(/[%_\\]/g, "").trim();
  const rows = await getDb().audit_log.findMany({
    where: {
      ...(opts.before && Number.isFinite(opts.before) ? { id: { lt: opts.before } } : {}),
      ...(action ? { action: { startsWith: action } } : {}),
    },
    orderBy: { id: "desc" },
    take: limit,
  });
  return rows.map((r) => ({ ...r, at: iso(r.at)! }));
}
