import Link from "next/link";
import { FileText, ImagePlus, Link2, MessageSquare } from "lucide-react";
import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { countUnread } from "@/lib/server/forms/store";
import { listBackups } from "@/lib/server/backup/service";
import { When } from "@/components/admin/when";

export default async function Dashboard() {
  const s = await requirePageSession();
  const can = (p: string) => s.user.permissions.has(p);
  const sections = can("content.read") ? await listSectionsAdmin() : [];
  const drafts = sections.filter((x) => x.hasDraft);
  const unread = can("forms.read") ? countUnread() : 0;
  const lastBackup = can("backups.manage") && s.user.roleKey === "super_admin" ? listBackups().find((b) => !b.preRestore) : undefined;
  const tiles = [
    can("content.read") && { href: "/admin/content", icon: FileText, title: "Change page words", text: "Home, pricing, about and more.", main: true },
    can("forms.read") && { href: "/admin/forms", icon: MessageSquare, title: "Read messages", text: "New leads from your forms.", count: unread },
    can("media.read") && { href: "/admin/media", icon: ImagePlus, title: "Add a picture", text: "Upload once, use anywhere." },
    can("menus.manage") && { href: "/admin/menus", icon: Link2, title: "Edit menus", text: "Top bar and footer links." },
  ].filter(Boolean) as { href: string; icon: typeof FileText; title: string; text: string; main?: boolean; count?: number }[];

  return (
    <>
      <h1>What do you want to do?</h1>
      <p className="adm-lead">Hi {s.user.name}. Pick a job. Everything else is in the bar at the top.</p>
      {tiles.length > 0 && (
        <div className="adm-tiles">
          {tiles.map((t) => (
            <Link key={t.href} href={t.href} className={`adm-tile${t.main ? " main" : ""}`}>
              <span className="adm-tile-icon" aria-hidden="true">
                <t.icon size={20} />
              </span>
              {t.count ? (
                <span className="adm-count">
                  {t.count}
                  <span className="adm-sr"> new</span>
                </span>
              ) : null}
              <strong>{t.title}</strong>
              <span>{t.text}</span>
            </Link>
          ))}
        </div>
      )}
      {can("content.read") &&
        (drafts.length ? (
          <div className="adm-list">
            <div className="adm-list-head">
              <span>Waiting to go live</span>
              <span className="adm-badge">{drafts.length === 1 ? "1 draft" : `${drafts.length} drafts`}</span>
            </div>
            {drafts.map((d) => (
              <div className="adm-li" key={d.key}>
                <div className="adm-li-main">
                  {d.page}: {d.label}
                  <small>
                    Saved <When iso={d.draftUpdatedAt} />. Visitors do not see it yet.
                  </small>
                </div>
                <div className="adm-li-side">
                  <span className="adm-badge warn">Draft</span>
                  <Link className="adm-btn sec" href={`/admin/content/${d.key}`}>
                    Continue
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="adm-empty">
            <strong>Nothing is waiting to go live.</strong>
            <p>When you save a draft, it shows up here until you publish it.</p>
            <div className="adm-row">
              <Link className="adm-btn" href="/admin/content">
                Change page words
              </Link>
            </div>
          </div>
        ))}
      {can("backups.manage") && s.user.roleKey === "super_admin" && (
        <p className="adm-hint" style={{ marginTop: 16 }}>
          {lastBackup ? (
            <>
              Last backup: <When iso={lastBackup.createdAt} />. <Link href="/admin/backups">Open backups</Link>
            </>
          ) : (
            <>
              No backup yet. <Link href="/admin/backups">Make one now</Link>
            </>
          )}
        </p>
      )}
    </>
  );
}
