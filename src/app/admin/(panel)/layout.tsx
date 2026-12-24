import { redirect } from "next/navigation";
import { TriangleAlertIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AdminShell } from "@/components/admin/shell";
import { ADMIN_NAV } from "@/lib/admin/nav";
import { summarizePages } from "@/lib/admin/pages";
import { listSectionsAdmin } from "@/lib/server/content";
import { currentSession, csrfFor } from "@/lib/server/auth";
import { countUnread } from "@/lib/server/forms/store";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  let session;
  try {
    session = await currentSession();
  } catch {
    return (
      <main className="mx-auto w-full max-w-xl p-6">
        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertTitle>Storage not configured</AlertTitle>
          <AlertDescription>The admin database or ADMIN_SECRET is not available on this server. See docs/ADMIN.md. The public site is not affected.</AlertDescription>
        </Alert>
      </main>
    );
  }
  if (!session) redirect("/admin/login");
  const p = session.user.permissions;
  const nav = ADMIN_NAV.filter((n) => !n.permission || p.has(n.permission));
  const pages = p.has("content.read") ? summarizePages(await listSectionsAdmin()) : [];
  const unread = p.has("forms.read") ? await countUnread() : 0;
  return (
    <AdminShell nav={nav} pages={pages} csrf={csrfFor(session)} permissions={[...p]} name={session.user.name} role={session.user.roleName} unread={unread}>
      {children}
    </AdminShell>
  );
}
