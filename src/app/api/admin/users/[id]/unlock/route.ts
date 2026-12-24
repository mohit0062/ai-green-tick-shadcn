import { route, badRequest } from "@/lib/server/http";
import { unlockLogins } from "@/lib/server/auth";
import { getDb } from "@/lib/server/db";
import { notFound } from "@/lib/server/errors";

// A super admin clears the sign-in lock of one account (the check for super admin is inside unlockLogins).
export const POST = route<undefined, { id: string }>({ permission: "users.manage" }, async ({ params, user, ip }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad user id.");
  const row = await getDb().users.findUnique({ where: { id }, select: { email: true } });
  if (!row) throw notFound("User not found.");
  return { cleared: await unlockLogins(user!, ip, row.email) };
});
