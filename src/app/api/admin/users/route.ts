import { route } from "@/lib/server/http";
import { confirmPassword } from "@/lib/server/auth";
import { createUser, listUsers } from "@/lib/server/users";
import { v } from "@/lib/validate";

export const GET = route({ permission: "users.read" }, async () => listUsers());

export const POST = route(
  {
    permission: "users.manage",
    body: v.object({
      email: v.string({ min: 3, max: 200 }),
      name: v.string({ min: 1, max: 100 }),
      password: v.string({ min: 1, max: 200, trim: false }),
      roleId: v.int({ min: 1 }),
      confirmPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ body, user, ip }) => {
    await confirmPassword(user!, body.confirmPassword, ip);
    return createUser(user!, ip, body);
  },
);
