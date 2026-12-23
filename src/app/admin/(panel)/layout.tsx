import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/shell";
import { ADMIN_NAV } from "@/lib/admin/nav";
import { currentSession, csrfFor } from "@/lib/server/auth";
import { countUnread } from "@/lib/server/forms/store";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  let session;
  try {
    session = await currentSession();
  } catch {
    return (
      <main className="adm-main">
        <h1>Storage not configured</h1>
        <p>The admin database or ADMIN_SECRET is not available on this server. See docs/ADMIN.md. The public site is not affected.</p>
      </main>
    );
  }
  if (!session) redirect("/admin/login");
  const p = session.user.permissions;
  const nav = ADMIN_NAV.filter((n) => !n.permission || p.has(n.permission));
  return (
    <AdminShell nav={nav} csrf={csrfFor(session)} permissions={[...p]} name={session.user.name} role={session.user.roleName} unread={p.has("forms.read") ? countUnread() : 0}>
      {children}
    </AdminShell>
  );
}
