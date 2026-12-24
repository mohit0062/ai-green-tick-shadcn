import { requirePageSession } from "@/lib/server/page";
import { listUsers } from "@/lib/server/users";
import { listRoles } from "@/lib/server/roles";
import { UsersManager } from "@/components/admin/users-manager";
import { PageHeader } from "@/components/admin/page-header";

export default async function UsersPage() {
  const s = await requirePageSession("users.read");
  const roles = (await listRoles()).map((r) => ({ id: r.id, name: r.name }));
  return (
    <>
      <PageHeader title="People" description="Who can sign in to this admin, and what each person may do." />
      <UsersManager users={await listUsers()} roles={roles} canManage={s.user.permissions.has("users.manage")} meId={s.user.id} />
    </>
  );
}
