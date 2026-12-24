import { route } from "@/lib/server/http";
import { assertMayGrant, confirmPassword } from "@/lib/server/auth";
import { createRole, listRoles } from "@/lib/server/roles";
import { v } from "@/lib/validate";

export const GET = route({ permission: "roles.read" }, async () => listRoles());

// A new custom role. Needs the caller's own password again, and the caller can only grant permissions they hold.
export const POST = route(
  {
    permission: "roles.manage",
    body: v.object({
      name: v.string({ min: 2, max: 60 }),
      description: v.string({ max: 200 }),
      permissions: v.array(v.string({ max: 60 }), { max: 100 }),
      confirmPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ body, user, ip }) => {
    await confirmPassword(user!, body.confirmPassword, ip);
    assertMayGrant(user!, body.permissions);
    return { id: await createRole(user!, ip, body) };
  },
);
