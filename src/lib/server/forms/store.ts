import "server-only";
import { audit } from "../audit";
import { getDb, tx } from "../db";
import { notFound, tooMany } from "../errors";
import { dedupeKey } from "./guard";
import { FORM_KEYS, STATUSES, toRecord, type FormKey, type FormStatus } from "./schemas";

/** Cap on stored submissions per form per hour, all visitors together (a per-IP limit needs a trusted proxy; see docs/parts/a.md). */
const hourlyCap = () => Math.max(1, Number(process.env.FORMS_HOURLY_CAP) || 120);
/** How many times one email address may send the same form per hour. */
const PER_KEY_CAP = 3;

export type SubmissionRow = {
  id: number;
  form: FormKey;
  status: FormStatus;
  name: string;
  email: string;
  phone: string;
  data_json: string;
  consent: number;
  created_at: string;
  updated_at: string | null;
};

const COLS = "id, form, status, name, email, phone, data_json, consent, created_at, updated_at";
const hourAgo = () => new Date(Date.now() - 3_600_000).toISOString();

/** Counts and inserts in one transaction, so two requests cannot both pass a cap that has one place left. */
export function saveSubmission(form: FormKey, body: Record<string, unknown>): number {
  const r = toRecord(form, body);
  const key = dedupeKey(r.email);
  return tx((db) => {
    const since = hourAgo();
    const all = db.prepare("SELECT COUNT(*) n FROM form_submissions WHERE form = ? AND created_at >= ?").get(form, since) as { n: number };
    if (all.n >= hourlyCap()) throw tooMany("We are getting a lot of messages right now. Please try again in a little while.");
    const same = db.prepare("SELECT COUNT(*) n FROM form_submissions WHERE dedupe_key = ? AND form = ? AND created_at >= ?").get(key, form, since) as { n: number };
    if (same.n >= PER_KEY_CAP) throw tooMany("We already have your messages. Please wait before sending another.");
    const res = db
      .prepare("INSERT INTO form_submissions (form, name, email, phone, data_json, consent, dedupe_key) VALUES (?,?,?,?,?,?,?)")
      .run(form, r.name, r.email, r.phone, JSON.stringify(r.data), r.consent ? 1 : 0, key);
    return Number(res.lastInsertRowid);
  });
}

export type ListOpts = { form?: string; status?: string; before?: number; limit?: number };

function where(o: ListOpts): { sql: string; args: (string | number)[] } {
  const w: string[] = [];
  const args: (string | number)[] = [];
  if (o.form && (FORM_KEYS as readonly string[]).includes(o.form)) (w.push("form = ?"), args.push(o.form));
  if (o.status && (STATUSES as readonly string[]).includes(o.status)) (w.push("status = ?"), args.push(o.status));
  if (o.before && Number.isFinite(o.before)) (w.push("id < ?"), args.push(o.before));
  return { sql: w.length ? " WHERE " + w.join(" AND ") : "", args };
}

export function listSubmissions(o: ListOpts = {}): SubmissionRow[] {
  const limit = Math.min(Math.max(Math.trunc(o.limit ?? 50), 1), 10_000);
  const { sql, args } = where(o);
  return getDb().prepare(`SELECT ${COLS} FROM form_submissions${sql} ORDER BY id DESC LIMIT ?`).all(...args, limit) as unknown as SubmissionRow[];
}

export function getSubmission(id: number): SubmissionRow {
  const row = getDb().prepare(`SELECT ${COLS} FROM form_submissions WHERE id = ?`).get(id) as SubmissionRow | undefined;
  if (!row) throw notFound("Submission not found.");
  return row;
}

type Actor = { id: number; email: string };

export function setStatus(user: Actor, ip: string, id: number, status: FormStatus): SubmissionRow {
  return tx((db) => {
    const before = getSubmission(id);
    db.prepare("UPDATE form_submissions SET status = ?, updated_at = ?, updated_by = ? WHERE id = ?").run(status, new Date().toISOString(), user.id, id);
    audit({ user, ip, action: "forms.status", targetType: "form_submission", targetId: String(id), summary: `Submission #${id} (${before.form}): ${before.status} to ${status}`, before: { status: before.status }, after: { status } }, db);
    return { ...before, status };
  });
}

/** The audit row keeps the id and form only. The visitor's personal data is not copied into the log. */
export function deleteSubmission(user: Actor, ip: string, id: number): void {
  tx((db) => {
    const before = getSubmission(id);
    db.prepare("DELETE FROM form_submissions WHERE id = ?").run(id);
    audit({ user, ip, action: "forms.delete", targetType: "form_submission", targetId: String(id), summary: `Deleted submission #${id} (${before.form})` }, db);
  });
}

export function countUnread(): number {
  return (getDb().prepare("SELECT COUNT(*) n FROM form_submissions WHERE status = 'new'").get() as { n: number }).n;
}

/** A cell that starts with = + - @ tab or CR is read as a formula by spreadsheets; a leading ' makes it text. */
export function csvCell(value: unknown): string {
  let s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(rows: SubmissionRow[]): string {
  const head = ["id", "created_at", "form", "status", "name", "email", "phone", "consent", "fields"];
  const lines = rows.map((r) => [r.id, r.created_at, r.form, r.status, r.name, r.email, r.phone, r.consent ? "yes" : "no", r.data_json].map(csvCell).join(","));
  return [head.join(","), ...lines].join("\r\n") + "\r\n";
}
