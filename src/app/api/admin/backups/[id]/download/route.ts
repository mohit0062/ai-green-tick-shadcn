import { route, badRequest } from "@/lib/server/http";
import { assertBackupAccess, downloadBackup } from "@/lib/server/backup/service";
import { v } from "@/lib/validate";

// POST on purpose: the step-up password travels in the body, never in a URL.
export const POST = route<{ confirmPassword: string }, { id: string }>(
  { permission: "backups.manage", body: v.object({ confirmPassword: v.string({ min: 1, max: 200, trim: false }) }) },
  async ({ params, body, user, ip }) => {
    assertBackupAccess(user!);
    const id = Number(params.id);
    if (!Number.isSafeInteger(id) || id < 1) throw badRequest("Bad backup id.");
    return downloadBackup(user!, ip, id, body.confirmPassword);
  },
);
