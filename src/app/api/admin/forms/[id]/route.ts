import { route, badRequest } from "@/lib/server/http";
import { deleteSubmission, getSubmission, updateLead, type LeadPatch } from "@/lib/server/forms/store";
import { STATUSES } from "@/lib/server/forms/schemas";
import { v, type Schema } from "@/lib/validate";

const idOf = (p: { id: string }) => {
  const id = Number(p.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad submission id.");
  return id;
};

/** Missing = leave as it is. null = clear. Otherwise the inner schema. */
const clearable = <T,>(inner: Schema<T>): Schema<T | null | undefined> => (input, path) =>
  input === undefined ? { ok: true, value: undefined } : input === null ? { ok: true, value: null } : inner(input, path);

const patchSchema = v.object({
  status: v.optional(v.oneOf(STATUSES)),
  assigned_to: clearable(v.int({ min: 1, max: 2_000_000_000 })),
  notes: v.optional(v.string({ max: 5000, trim: false })),
  follow_up_on: clearable(v.string({ min: 10, max: 10, pattern: /^\d{4}-\d{2}-\d{2}$/ })),
  deal_value: clearable(v.int({ min: 0, max: 2_000_000_000 })),
});

export const GET = route<undefined, { id: string }>({ permission: "forms.read" }, async ({ params }) => getSubmission(idOf(params)));

/** Stage, owner, notes, follow-up day and deal value. Needs leads.edit (editor and super admin). */
export const PATCH = route<LeadPatch, { id: string }>(
  { permission: "leads.edit", body: patchSchema as Schema<LeadPatch> },
  async ({ params, body, user, ip }) => {
    if (!Object.keys(body).length) throw badRequest("Nothing to change.");
    return updateLead(user!, ip, idOf(params), body);
  },
);

export const DELETE = route<undefined, { id: string }>({ permission: "forms.manage" }, async ({ params, user, ip }) => {
  await deleteSubmission(user!, ip, idOf(params));
  return { deleted: true };
});
