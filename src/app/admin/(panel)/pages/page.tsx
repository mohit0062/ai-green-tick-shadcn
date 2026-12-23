import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { listSeoAdmin } from "@/lib/server/site-content";
import { SEO_PAGES } from "@/lib/cms/seo-pages";
import { SECTIONS } from "@/cms/registry";

export default async function PagesList() {
  const s = await requirePageSession("content.read");
  const seo = listSeoAdmin();
  const canSeo = s.user.permissions.has("seo.manage");
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Pages</h1>
          <p>Every page of your website, and what you can change on it.</p>
        </div>
      </div>
      <div className="adm-list">
        {SEO_PAGES.map((p, i) => {
          const n = SECTIONS.filter((x) => x.key.startsWith(p.key.replace(/-/g, "") + ".") || x.key.startsWith(p.key + ".")).length;
          return (
            <div className="adm-li" key={p.key} style={i === 0 ? { borderTop: 0 } : undefined}>
              <div className="adm-li-main">
                {p.label}
                <small>
                  <a href={p.path} target="_blank" rel="noopener noreferrer">
                    {p.path}
                    <span className="adm-sr"> (opens the live page in a new tab)</span>
                  </a>
                </small>
              </div>
              <div className="adm-li-side">
                {seo[p.path] ? <span className="adm-badge">Search text changed</span> : <span className="adm-badge gray">Search text built-in</span>}
                {canSeo && (
                  <Link className="adm-btn sec" href="/admin/seo">
                    Search appearance
                  </Link>
                )}
                {n ? (
                  <Link className="adm-btn sec" href="/admin/content">
                    {n === 1 ? "1 section" : `${n} sections`}
                  </Link>
                ) : (
                  <small>No editable text yet</small>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
