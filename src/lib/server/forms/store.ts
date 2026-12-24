import "server-only";
import type { Prisma } from "@prisma/client";
import { audit } from "../audit";
import { getDb, iso, tx } from "../db";
import { badRequest, notFound, tooMany } from "../errors";
import { enqueueLeadMail } from "../outbox";
import { norm, type Attribution, type Touch } from "../leads/attribution";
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
  /** The team member who owns the lead (a user id), and that person's name. */
  assigned_to: number | null;
  owner_name: string | null;
  notes: string;
  /** Follow-up day, YYYY-MM-DD. */
  follow_up_on: string | null;
  /** Deal value in whole rupees. */
  deal_value: number | null;
  campaign: string;
  source: string;
  first_touch: Touch | null;
  last_touch: Touch | null;
};

const SELECT = {
  id: true, form: true, status: true, name: true, email: true, phone: true, data_json: true, consent: true, created_at: true, updated_at: true, mail_status: true,
  assigned_to: true, notes: true, follow_up_on: true, deal_value: true, campaign: true, source: true, first_touch: true, last_touch: true,
} as const;
type Picked = Prisma.form_submissionsGetPayload<{ select: typeof SELECT }>;
const day = (d: Date | null): string | null => (d ? d.toISOString().slice(0, 10) : null);
const toRow = (r: Picked, owners: Map<number, string> = new Map()): SubmissionRow => ({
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
  assigned_to: r.assigned_to,
  owner_name: r.assigned_to == null ? null : (owners.get(r.assigned_to) ?? `User #${r.assigned_to}`),
  notes: r.notes,
  follow_up_on: day(r.follow_up_on),
  deal_value: r.deal_value,
  campaign: r.campaign,
  source: r.source,
  first_touch: (r.first_touch as Touch | null) ?? null,
  last_touch: (r.last_touch as Touch | null) ?? null,
});

/** Names of the users that own the given rows, in one query. */
async function ownerNames(rows: Picked[]): Promise<Map<number, string>> {
  const ids = [...new Set(rows.map((r) => r.assigned_to).filter((x): x is number => x != null))];
  if (!ids.length) return new Map();
  const us = await getDb().users.findMany({ where: { id: { in: ids } }, select: { id: true, name: true } });
  return new Map(us.map((u) => [u.id, u.name]));
}
const hourAgo = () => new Date(Date.now() - 3_600_000);

/** Counts and inserts in one transaction, so two requests cannot both pass a cap that has one place left. */
export async function saveSubmission(form: FormKey, body: Record<string, unknown>, att?: Attribution): Promise<number> {
  const r = toRecord(form, body);
  const key = dedupeKey(r.email);
  return tx(async (db) => {
    const since = hourAgo();
    const all = await db.form_submissions.count({ where: { form, created_at: { gte: since } } });
    if (all >= hourlyCap()) throw tooMany("We are getting a lot of messages right now. Please try again in a little while.");
    const same = await db.form_submissions.count({ where: { dedupe_key: key, form, created_at: { gte: since } } });
    if (same >= PER_KEY_CAP) throw tooMany("We already have your messages. Please wait before sending another.");
    const created = await db.form_submissions.create({
      data: { form, name: r.name, email: r.email, phone: r.phone, data_json: JSON.parse(JSON.stringify(r.data).replace(/\\u0000/g, "")) as Prisma.InputJsonValue /* jsonb cannot hold a NUL character */, consent: !!r.consent, dedupe_key: key,
        campaign: att?.campaign ?? "", source: att?.source ?? "",
        first_touch: att?.first ? (att.first as Prisma.InputJsonValue) : undefined, last_touch: att?.last ? (att.last as Prisma.InputJsonValue) : undefined },
      select: { id: true },
    });
    // The email is queued in the same transaction: the lead and its alert are saved together, or neither is.
    await enqueueLeadMail(db, { id: created.id, form, name: r.name, email: r.email, phone: r.phone, data: r.data });
    return created.id;
  });
}

export type ListOpts = {
  form?: string;
  /** A stage key. */
  status?: string;
  /** A user id, or "none" for leads nobody owns. */
  owner?: string;
  /** A campaign name, or "none" for leads with no campaign. */
  campaign?: string;
  /** First and last day (YYYY-MM-DD, UTC) of the day the lead arrived. */
  from?: string;
  to?: string;
  /** Looks in name, email and phone. */
  q?: string;
  before?: number;
  limit?: number;
};

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** A date from the query string, or null when it is not a real day. */
export function parseDay(s: string | undefined): Date | null {
  if (!s || !DAY.test(s)) return null;
  const d = new Date(s + "T00:00:00.000Z");
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s ? null : d;
}

function where(o: ListOpts): Prisma.form_submissionsWhereInput {
  const w: Prisma.form_submissionsWhereInput = {};
  if (o.form && (FORM_KEYS as readonly string[]).includes(o.form)) w.form = o.form;
  if (o.status && (STATUSES as readonly string[]).includes(o.status)) w.status = o.status;
  if (o.before && Number.isFinite(o.before)) w.id = { lt: o.before };
  if (o.owner === "none") w.assigned_to = null;
  else if (o.owner && /^\d{1,9}$/.test(o.owner)) w.assigned_to = Number(o.owner);
  if (o.campaign === "none") w.campaign = "";
  else if (o.campaign) w.campaign = norm(o.campaign).slice(0, 150);
  const from = parseDay(o.from);
  const to = parseDay(o.to);
  if (from || to) w.created_at = { ...(from ? { gte: from } : {}), ...(to ? { lt: new Date(to.getTime() + 86_400_000) } : {}) };
  const q = o.q?.trim().slice(0, 100);
  if (q) w.OR = ["name", "email", "phone"].map((f) => ({ [f]: { contains: q, mode: "insensitive" as const } }));
  return w;
}

export async function listSubmissions(o: ListOpts = {}): Promise<SubmissionRow[]> {
  const limit = Math.min(Math.max(Math.trunc(o.limit ?? 50), 1), 10_000);
  const rows = await getDb().form_submissions.findMany({ where: where(o), orderBy: { id: "desc" }, take: limit, select: SELECT });
  const owners = await ownerNames(rows);
  return rows.map((r) => toRow(r, owners));
}

/** The campaign names that exist on leads, for the filter list. */
export async function leadCampaigns(): Promise<string[]> {
  const rows = await getDb().form_submissions.groupBy({ by: ["campaign"], where: { campaign: { not: "" } }, orderBy: { campaign: "asc" }, take: 200 });
  return rows.map((r) => r.campaign);
}

/** People a lead can be given to: active users, by name. */
export async function assignableUsers(): Promise<{ id: number; name: string }[]> {
  return getDb().users.findMany({ where: { disabled: false }, orderBy: { name: "asc" }, select: { id: true, name: true } });
}

export async function getSubmission(id: number): Promise<SubmissionRow> {
  const row = await getDb().form_submissions.findUnique({ where: { id }, select: SELECT });
  if (!row) throw notFound("Submission not found.");
  return toRow(row, await ownerNames([row]));
}

type Actor = { id: number; email: string };

/** What an editor may change on a lead. A key that is missing stays as it is; null clears owner, follow-up day and deal value. */
export type LeadPatch = { status?: FormStatus; assigned_to?: number | null; notes?: string; follow_up_on?: string | null; deal_value?: number | null };

export async function updateLead(user: Actor, ip: string, id: number, patch: LeadPatch): Promise<SubmissionRow> {
  const data: Prisma.form_submissionsUncheckedUpdateInput = {};
  if (patch.follow_up_on !== undefined) {
    if (patch.follow_up_on === null) data.follow_up_on = null;
    else {
      const d = parseDay(patch.follow_up_on);
      if (!d) throw badRequest("The follow-up day is not a real date.");
      data.follow_up_on = d;
    }
  }
  return tx(async (db) => {
    const found = await db.form_submissions.findUnique({ where: { id }, select: SELECT });
    if (!found) throw notFound("Submission not found.");
    if (patch.assigned_to != null) {
      const u = await db.users.findUnique({ where: { id: patch.assigned_to }, select: { disabled: true } });
      if (!u || u.disabled) throw badRequest("That person cannot be given leads.");
    }
    if (patch.status !== undefined) data.status = patch.status;
    if (patch.assigned_to !== undefined) data.assigned_to = patch.assigned_to;
    if (patch.notes !== undefined) data.notes = patch.notes.replace(/\u0000/g, "");
    if (patch.deal_value !== undefined) data.deal_value = patch.deal_value;
    const before = toRow(found);
    await db.form_submissions.update({ where: { id }, data: { ...data, updated_at: new Date(), updated_by: user.id } });
    const after = toRow((await db.form_submissions.findUnique({ where: { id }, select: SELECT }))!);
    // The audit row holds the changed values. Notes can hold personal data, so only their length is logged.
    const keys = ["status", "assigned_to", "follow_up_on", "deal_value"] as const;
    const changed = keys.filter((k) => before[k] !== after[k]);
    const notesChanged = before.notes !== after.notes;
    const pick = (r: SubmissionRow) => ({ ...Object.fromEntries(changed.map((k) => [k, r[k]])), ...(notesChanged ? { notes_length: r.notes.length } : {}) });
    if (changed.length || notesChanged) {
      await audit({ user, ip, action: "leads.update", targetType: "form_submission", targetId: String(id), summary: `Lead #${id} (${before.form}): changed ${[...changed, ...(notesChanged ? ["notes"] : [])].join(", ")}`, before: pick(before), after: pick(after) }, db);
    }
    const names = after.assigned_to == null ? new Map<number, string>() : new Map((await db.users.findMany({ where: { id: after.assigned_to }, select: { id: true, name: true } })).map((u) => [u.id, u.name]));
    return { ...after, owner_name: after.assigned_to == null ? null : (names.get(after.assigned_to) ?? null) };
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
