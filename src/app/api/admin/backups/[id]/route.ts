import { route } from "@/lib/server/http";
import { assertBackupAccess, deleteBackup } from "@/lib/server/backup/service";
import { v } from "@/lib/validate";

// The id is the backup name (YYYYMMDD-HHMMSS); the service checks it against the name rule and the folder.
export const DELETE = route<{ confirmPassword: string }, { id: string }>(
  { permission: "backups.manage", body: v.object({ confirmPassword: v.string({ min: 1, max: 200, trim: false }) }) },
  async ({ params, body, user, ip }) => {
    assertBackupAccess(user!);
    await deleteBackup(user!, ip, params.id, body.confirmPassword);
    return { deleted: true };
  },
);
