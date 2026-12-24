import { route, badRequest } from "@/lib/server/http";
import { deleteSubmission, getSubmission, setStatus } from "@/lib/server/forms/store";
import { STATUSES, type FormStatus } from "@/lib/server/forms/schemas";
import { v } from "@/lib/validate";

const idOf = (p: { id: string }) => {
  const id = Number(p.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad submission id.");
  return id;
};

export const GET = route<undefined, { id: string }>({ permission: "forms.read" }, async ({ params }) => getSubmission(idOf(params)));

export const PATCH = route<{ status: FormStatus }, { id: string }>(
  { permission: "forms.manage", body: v.object({ status: v.oneOf(STATUSES) }) },
  async ({ params, body, user, ip }) => setStatus(user!, ip, idOf(params), body.status),
);

export const DELETE = route<undefined, { id: string }>({ permission: "forms.manage" }, async ({ params, user, ip }) => {
  await deleteSubmission(user!, ip, idOf(params));
  return { deleted: true };
});
