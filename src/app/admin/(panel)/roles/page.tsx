import { requirePageSession } from "@/lib/server/page";
import { listPermissions, listRoles } from "@/lib/server/roles";
import { RolesManager } from "@/components/admin/roles-manager";

export default async function RolesPage() {
  const s = await requirePageSession("roles.read");
  return (
    <>
      <h1>Roles &amp; permissions</h1>
      <RolesManager roles={listRoles()} permissions={listPermissions()} canManage={s.user.permissions.has("roles.manage")} />
    </>
  );
}
