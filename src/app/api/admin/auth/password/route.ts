import { route } from "@/lib/server/http";
import { changeOwnPassword } from "@/lib/server/users";
import { v } from "@/lib/validate";

// A signed-in user changes their own password. Needs the current password. Every session of the user ends, so sign in again.
export const POST = route(
  {
    permission: "any",
    body: v.object({
      currentPassword: v.string({ min: 1, max: 200, trim: false }),
      newPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ body, user, ip }) => {
    await changeOwnPassword(user!, ip, body.currentPassword, body.newPassword);
    return { changed: true };
  },
);
