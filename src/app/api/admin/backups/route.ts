import { route } from "@/lib/server/http";
import { assertBackupAccess, createBackup, listBackups } from "@/lib/server/backup/service";

export const GET = route({ permission: "backups.manage" }, async ({ user }) => {
  assertBackupAccess(user!);
  return { backups: await listBackups() };
});

// No body: the CSRF token comes in the x-csrf-token header (route() enforces that).
export const POST = route({ permission: "backups.manage" }, async ({ user, ip }) => {
  assertBackupAccess(user!);
  return createBackup(user!, ip);
});
