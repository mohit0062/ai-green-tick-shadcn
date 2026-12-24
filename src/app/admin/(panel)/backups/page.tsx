import { requirePageSession } from "@/lib/server/page";
import { listBackups } from "@/lib/server/backup/service";
import { BackupsManager } from "./backups-manager";
import { PageHeader } from "@/components/admin/page-header";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default async function BackupsPage() {
  const s = await requirePageSession("backups.manage");
  const isSuper = s.user.roleKey === "super_admin";
  return (
    <>
      <PageHeader title="Backups" description="A saved copy of your database and pictures. Make one before big changes. Restoring is done on the server." />
      {isSuper ? (
        <BackupsManager initial={await listBackups()} />
      ) : (
        <Alert>
          <AlertDescription>Only a super admin can manage backups.</AlertDescription>
        </Alert>
      )}
    </>
  );
}
