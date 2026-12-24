import { route } from "@/lib/server/http";
import { assertCodeAccess, previewCodeFile } from "@/lib/server/code/service";
import { v } from "@/lib/validate";

// Diff against the file on disk plus the syntax result. Writes nothing.
export const POST = route(
  {
    permission: "code.edit",
    body: v.object({
      path: v.string({ min: 1, max: 300, trim: false }),
      content: v.string({ max: 210_000, trim: false }),
      confirmPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ req, body, user, ip }) => {
    assertCodeAccess(req, user!);
    return previewCodeFile(user!, ip, body.path, body.content, body.confirmPassword);
  },
);
