import { route } from "@/lib/server/http";
import { assertBackupAccess, verifyBackup } from "@/lib/server/backup/service";

// Read-only check of one backup. No body; the CSRF token comes in the x-csrf-token header (route() enforces that).
export const POST = route<undefined, { id: string }>({ permission: "backups.manage" }, async ({ params, user, ip }) => {
  assertBackupAccess(user!);
  return verifyBackup(user!, ip, params.id);
});
