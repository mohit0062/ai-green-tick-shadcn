import { route, badRequest } from "@/lib/server/http";
import { deleteSpend } from "@/lib/server/leads/campaigns";

export const DELETE = route<undefined, { id: string }>({ permission: "campaigns.edit" }, async ({ params, user, ip }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad id.");
  await deleteSpend(user!, ip, id);
  return { deleted: true };
});
