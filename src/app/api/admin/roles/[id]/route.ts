import { route, badRequest } from "@/lib/server/http";
import { assertMayGrant, confirmPassword } from "@/lib/server/auth";
import { deleteRole, updateRole } from "@/lib/server/roles";
import { v } from "@/lib/validate";

const idOf = (s: string) => {
  const id = Number(s);
  if (!Number.isInteger(id) || id < 1) throw badRequest("Bad role id.");
  return id;
};

export const PUT = route<{ name: string; description: string; permissions: string[]; confirmPassword: string }, { id: string }>(
  {
    permission: "roles.manage",
    body: v.object({
      name: v.string({ min: 2, max: 60 }),
      description: v.string({ max: 200 }),
      permissions: v.array(v.string({ max: 60 }), { max: 100 }),
      confirmPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ params, body, user, ip }) => {
    await confirmPassword(user!, body.confirmPassword, ip);
    assertMayGrant(user!, body.permissions);
    await updateRole(user!, ip, idOf(params.id), body);
    return {};
  },
);

export const DELETE = route<{ confirmPassword: string }, { id: string }>(
  { permission: "roles.manage", body: v.object({ confirmPassword: v.string({ min: 1, max: 200, trim: false }) }) },
  async ({ params, body, user, ip }) => {
    await confirmPassword(user!, body.confirmPassword, ip);
    await deleteRole(user!, ip, idOf(params.id));
    return {};
  },
);
