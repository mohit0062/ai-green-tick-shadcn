import { requirePageSession } from "@/lib/server/page";
import { listBackups } from "@/lib/server/backup/service";
import { BackupsManager } from "./backups-manager";

export default async function BackupsPage() {
  const s = await requirePageSession("backups.manage");
  const isSuper = s.user.roleKey === "super_admin";
  return (
    <>
      <h1>Backups</h1>
      {isSuper ? (
        <BackupsManager initial={listBackups()} />
      ) : (
        <div className="adm-card">
          <p>Only a super admin can manage backups.</p>
        </div>
      )}
    </>
  );
}
