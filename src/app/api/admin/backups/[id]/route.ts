import { route, badRequest } from "@/lib/server/http";
import { assertBackupAccess, deleteBackup } from "@/lib/server/backup/service";
import { v } from "@/lib/validate";

export const DELETE = route<{ confirmPassword: string }, { id: string }>(
  { permission: "backups.manage", body: v.object({ confirmPassword: v.string({ min: 1, max: 200, trim: false }) }) },
  async ({ params, body, user, ip }) => {
    assertBackupAccess(user!);
    const id = Number(params.id);
    if (!Number.isSafeInteger(id) || id < 1) throw badRequest("Bad backup id.");
    await deleteBackup(user!, ip, id, body.confirmPassword);
    return { deleted: true };
  },
);
