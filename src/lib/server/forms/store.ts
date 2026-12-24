import "server-only";
import type { Prisma } from "@prisma/client";
import { audit } from "../audit";
import { getDb, iso, tx } from "../db";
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
  /** The submitted fields as JSON text (stored as jsonb, returned as text so callers did not change). */
  data_json: string;
  consent: number;
  created_at: string;
  updated_at: string | null;
  /** 'none' (no mail tried), 'sent' or 'failed'. */
  mail_status: string;
};

const SELECT = { id: true, form: true, status: true, name: true, email: true, phone: true, data_json: true, consent: true, created_at: true, updated_at: true, mail_status: true } as const;
type Picked = Prisma.form_submissionsGetPayload<{ select: typeof SELECT }>;
const toRow = (r: Picked): SubmissionRow => ({
  id: r.id,
  form: r.form as FormKey,
  status: r.status as FormStatus,
  name: r.name,
  email: r.email,
  phone: r.phone,
  data_json: JSON.stringify(r.data_json),
  consent: r.consent ? 1 : 0,
  created_at: iso(r.created_at)!,
  updated_at: iso(r.updated_at),
  mail_status: r.mail_status,
});
const hourAgo = () => new Date(Date.now() - 3_600_000);

/** Counts and inserts in one transaction, so two requests cannot both pass a cap that has one place left. */
export async function saveSubmission(form: FormKey, body: Record<string, unknown>): Promise<number> {
  const r = toRecord(form, body);
  const key = dedupeKey(r.email);
  return tx(async (db) => {
    const since = hourAgo();
    const all = await db.form_submissions.count({ where: { form, created_at: { gte: since } } });
    if (all >= hourlyCap()) throw tooMany("We are getting a lot of messages right now. Please try again in a little while.");
    const same = await db.form_submissions.count({ where: { dedupe_key: key, form, created_at: { gte: since } } });
    if (same >= PER_KEY_CAP) throw tooMany("We already have your messages. Please wait before sending another.");
    const created = await db.form_submissions.create({
      data: { form, name: r.name, email: r.email, phone: r.phone, data_json: JSON.parse(JSON.stringify(r.data).replace(/\\u0000/g, "")) as Prisma.InputJsonValue /* jsonb cannot hold a NUL character */, consent: !!r.consent, dedupe_key: key },
      select: { id: true },
    });
    return created.id;
  });
}

export type ListOpts = { form?: string; status?: string; before?: number; limit?: number };

function where(o: ListOpts): Prisma.form_submissionsWhereInput {
  const w: Prisma.form_submissionsWhereInput = {};
  if (o.form && (FORM_KEYS as readonly string[]).includes(o.form)) w.form = o.form;
  if (o.status && (STATUSES as readonly string[]).includes(o.status)) w.status = o.status;
  if (o.before && Number.isFinite(o.before)) w.id = { lt: o.before };
  return w;
}

/** Records whether the lead alert mail went out. A failed update is ignored: the lead is already saved. */
export async function setMailStatus(id: number, status: "sent" | "failed"): Promise<void> {
  try {
    await getDb().form_submissions.updateMany({ where: { id }, data: { mail_status: status } });
  } catch (e) {
    console.error(`[mail] could not record mail status for #${id}: ${e instanceof Error ? e.message : "error"}`);
  }
}

export async function listSubmissions(o: ListOpts = {}): Promise<SubmissionRow[]> {
  const limit = Math.min(Math.max(Math.trunc(o.limit ?? 50), 1), 10_000);
  const rows = await getDb().form_submissions.findMany({ where: where(o), orderBy: { id: "desc" }, take: limit, select: SELECT });
  return rows.map(toRow);
}

export async function getSubmission(id: number): Promise<SubmissionRow> {
  const row = await getDb().form_submissions.findUnique({ where: { id }, select: SELECT });
  if (!row) throw notFound("Submission not found.");
  return toRow(row);
}

type Actor = { id: number; email: string };

export async function setStatus(user: Actor, ip: string, id: number, status: FormStatus): Promise<SubmissionRow> {
  return tx(async (db) => {
    const found = await db.form_submissions.findUnique({ where: { id }, select: SELECT });
    if (!found) throw notFound("Submission not found.");
    const before = toRow(found);
    await db.form_submissions.update({ where: { id }, data: { status, updated_at: new Date(), updated_by: user.id } });
    await audit({ user, ip, action: "forms.status", targetType: "form_submission", targetId: String(id), summary: `Submission #${id} (${before.form}): ${before.status} to ${status}`, before: { status: before.status }, after: { status } }, db);
    return { ...before, status };
  });
}

/** The audit row keeps the id and form only. The visitor's personal data is not copied into the log. */
export async function deleteSubmission(user: Actor, ip: string, id: number): Promise<void> {
  await tx(async (db) => {
    const before = await db.form_submissions.findUnique({ where: { id }, select: { form: true } });
    if (!before) throw notFound("Submission not found.");
    await db.form_submissions.delete({ where: { id } });
    await audit({ user, ip, action: "forms.delete", targetType: "form_submission", targetId: String(id), summary: `Deleted submission #${id} (${before.form})` }, db);
  });
}

export function countUnread(): Promise<number> {
  return getDb().form_submissions.count({ where: { status: "new" } });
}

export { csvCell, toCsv } from "./csv";
