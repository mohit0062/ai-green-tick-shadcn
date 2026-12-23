import { requirePageSession } from "@/lib/server/page";
import { listUsers } from "@/lib/server/users";
import { listRoles } from "@/lib/server/roles";
import { UsersManager } from "@/components/admin/users-manager";

export default async function UsersPage() {
  const s = await requirePageSession("users.read");
  const roles = listRoles().map((r) => ({ id: r.id, name: r.name }));
  return (
    <>
      <h1>People</h1>
      <UsersManager users={listUsers()} roles={roles} canManage={s.user.permissions.has("users.manage")} meId={s.user.id} />
    </>
  );
}
