import { route } from "@/lib/server/http";
import { assertCodeAccess, rollbackCodeFile } from "@/lib/server/code/service";
import { v } from "@/lib/validate";

// Rollback is a new version: the current text is stored first, then the chosen old text is written.
export const POST = route(
  {
    permission: "code.edit",
    body: v.object({ versionId: v.int({ min: 1 }), confirmPassword: v.string({ min: 1, max: 200, trim: false }) }),
  },
  async ({ req, body, user, ip }) => {
    assertCodeAccess(req, user!);
    return rollbackCodeFile(user!, ip, body.versionId, body.confirmPassword);
  },
);
