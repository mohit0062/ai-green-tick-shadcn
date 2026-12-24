import { requirePageSession } from "@/lib/server/page";
import { PageHeader } from "@/components/admin/page-header";
import { AccountManager } from "@/components/admin/account-manager";

export default async function AccountPage() {
  const s = await requirePageSession();
  return (
    <>
      <PageHeader title="My account" description="Change your password, or sign out of every device where you are signed in." />
      <AccountManager name={s.user.name} email={s.user.email} role={s.user.roleName} />
    </>
  );
}
