import { route, badRequest } from "@/lib/server/http";
import { confirmPassword } from "@/lib/server/auth";
import { updateUser } from "@/lib/server/users";
import { v } from "@/lib/validate";

// Disable/enable, change role, rename, reset password. Needs the caller's own password again.
export const PATCH = route<
  { name?: string; roleId?: number; disabled?: boolean; password?: string; confirmPassword: string },
  { id: string }
>(
  {
    permission: "users.manage",
    body: v.object({
      name: v.optional(v.string({ min: 1, max: 100 })),
      roleId: v.optional(v.int({ min: 1 })),
      disabled: v.optional(v.boolean()),
      password: v.optional(v.string({ min: 1, max: 200, trim: false })),
      confirmPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ params, body, user, ip }) => {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id < 1) throw badRequest("Bad user id.");
    await confirmPassword(user!, body.confirmPassword, ip);
    const { confirmPassword: _c, ...patch } = body;
    return updateUser(user!, ip, id, patch);
  },
);
