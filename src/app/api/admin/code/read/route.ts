import { route } from "@/lib/server/http";
import { assertCodeAccess, readCodeFile } from "@/lib/server/code/service";
import { v } from "@/lib/validate";

// POST on purpose: the password for the step-up check travels in the body.
export const POST = route(
  {
    permission: "code.edit",
    body: v.object({ path: v.string({ min: 1, max: 300, trim: false }), confirmPassword: v.string({ min: 1, max: 200, trim: false }) }),
  },
  async ({ req, body, user, ip }) => {
    assertCodeAccess(req, user!);
    return readCodeFile(user!, ip, body.path, body.confirmPassword);
  },
);
