import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { countUnread } from "@/lib/server/forms/store";

export default async function Dashboard() {
  const s = await requirePageSession();
  const can = (p: string) => s.user.permissions.has(p);
  const sections = can("content.read") ? await listSectionsAdmin() : [];
  return (
    <>
      <h1>Dashboard</h1>
      <div className="adm-card">
        <p>
          Signed in as <strong>{s.user.email}</strong> ({s.user.roleName}).
        </p>
        <p>Your permissions: {[...s.user.permissions].sort().join(", ") || "none"}.</p>
      </div>
      {can("content.read") && (
        <div className="adm-card">
          <h2 style={{ marginTop: 0 }}>Content sections</h2>
          <p>
            {sections.length} editable, {sections.filter((x) => x.hasDraft).length} with a draft, {sections.filter((x) => x.published).length} published.{" "}
            <Link href="/admin/content">Open the editor</Link>
          </p>
        </div>
      )}
      {can("forms.read") && (
        <div className="adm-card">
          <h2 style={{ marginTop: 0 }}>Form data</h2>
          <p>
            {countUnread()} unread. Nobody is notified by email: leads wait here until someone opens the inbox. <Link href="/admin/forms">Open the inbox</Link>
          </p>
        </div>
      )}
    </>
  );
}
