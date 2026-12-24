import { route } from "@/lib/server/http";
import { assertBackupAccess, downloadBackup } from "@/lib/server/backup/service";
import { v } from "@/lib/validate";

// POST on purpose: the step-up password travels in the body, never in a URL. `file`: "db" (default) or "uploads".
export const POST = route<{ confirmPassword: string; file?: "db" | "uploads" }, { id: string }>(
  {
    permission: "backups.manage",
    body: v.object({ confirmPassword: v.string({ min: 1, max: 200, trim: false }), file: v.optional(v.oneOf(["db", "uploads"] as const)) }),
  },
  async ({ params, body, user, ip }) => {
    assertBackupAccess(user!);
    return downloadBackup(user!, ip, params.id, body.file ?? "db", body.confirmPassword);
  },
);
