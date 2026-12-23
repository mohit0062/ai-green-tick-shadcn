import "server-only";
import type { DatabaseSync } from "node:sqlite";
import { getDb } from "./db";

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
export function audit(a: AuditInput, db: DatabaseSync = getDb()): void {
  db.prepare(
    "INSERT INTO audit_log (user_id, user_email, action, target_type, target_id, summary, before_json, after_json, ip) VALUES (?,?,?,?,?,?,?,?,?)",
  ).run(
    a.user?.id ?? null,
    (a.user?.email ?? a.actorEmail ?? null)?.slice(0, 200) ?? null,
    a.action.slice(0, 80),
    a.targetType ?? null,
    a.targetId?.slice(0, 120) ?? null,
    a.summary.slice(0, 500),
    pack(a.before),
    pack(a.after),
    a.ip.slice(0, 64),
  );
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

export function listAudit(opts: { before?: number; action?: string; limit?: number } = {}): AuditRow[] {
  const limit = Math.min(Math.max(Math.trunc(opts.limit ?? 50), 1), 200);
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (opts.before && Number.isFinite(opts.before)) {
    where.push("id < ?");
    args.push(opts.before);
  }
  // Only fixed SQL text is built here. The action is a bound value, with LIKE wildcards removed.
  const action = opts.action?.replace(/[%_\\]/g, "").trim();
  if (action) {
    where.push("action LIKE ?");
    args.push(action + "%");
  }
  const sql = `SELECT id, at, user_id, user_email, action, target_type, target_id, summary, before_json, after_json, ip FROM audit_log${
    where.length ? " WHERE " + where.join(" AND ") : ""
  } ORDER BY id DESC LIMIT ?`;
  return getDb()
    .prepare(sql)
    .all(...args, limit) as unknown as AuditRow[];
}
