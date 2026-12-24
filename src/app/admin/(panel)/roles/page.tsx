import { requirePageSession } from "@/lib/server/page";
import { listPermissions, listRoles } from "@/lib/server/roles";
import { RolesManager } from "@/components/admin/roles-manager";
import { PageHeader } from "@/components/admin/page-header";

export default async function RolesPage() {
  const s = await requirePageSession("roles.read");
  return (
    <>
      <PageHeader title="Roles & permissions" description="A role is a set of things a person may do. Give each person the smallest role that fits." />
      <RolesManager roles={await listRoles()} permissions={await listPermissions()} canManage={s.user.permissions.has("roles.manage")} />
    </>
  );
}
