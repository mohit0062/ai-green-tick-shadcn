import { route } from "@/lib/server/http";
import { assertCodeAccess, saveCodeFile } from "@/lib/server/code/service";
import { v } from "@/lib/validate";

// Stores the old text as a version, then replaces the file atomically. The body is capped by route() at 512 KB.
export const POST = route(
  {
    permission: "code.edit",
    gate: (req, user) => assertCodeAccess(req, user),
    body: v.object({
      path: v.string({ min: 1, max: 300, trim: false }),
      content: v.string({ max: 210_000, trim: false }),
      baseSha256: v.string({ min: 64, max: 64, pattern: /^[0-9a-f]{64}$/ }),
      confirmPassword: v.string({ min: 1, max: 200, trim: false }),
    }),
  },
  async ({ body, user, ip }) => {
    return saveCodeFile(user!, ip, body.path, body.content, body.baseSha256, body.confirmPassword);
  },
);
