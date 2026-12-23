import { requirePageSession } from "@/lib/server/page";
import { ADMIN_NAV } from "@/lib/admin/nav";

/** Placeholder for a planned admin area. The owning branch replaces the page file that uses this. */
export async function Placeholder({ navKey }: { navKey: string }) {
  const item = ADMIN_NAV.find((n) => n.key === navKey)!;
  await requirePageSession(item.permission ?? undefined);
  return (
    <>
      <h1>{item.label}</h1>
      <div className="adm-card">
        <p>This area is not built yet. It is planned for the &quot;{item.owner}&quot; step.</p>
      </div>
    </>
  );
}
