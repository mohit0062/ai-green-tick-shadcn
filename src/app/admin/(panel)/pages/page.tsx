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
      <h1>Pages</h1>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Page</th>
              <th>Address</th>
              <th>Editable sections</th>
              <th>SEO</th>
            </tr>
          </thead>
          <tbody>
            {SEO_PAGES.map((p) => {
              const n = SECTIONS.filter((x) => x.key.startsWith(p.key + ".")).length;
              return (
                <tr key={p.key}>
                  <td>{p.label}</td>
                  <td>
                    <a href={p.path} target="_blank" rel="noopener noreferrer">
                      {p.path}
                    </a>
                  </td>
                  <td>{n ? <Link href="/admin/content">{n} (see Content)</Link> : "none yet"}</td>
                  <td>
                    {seo[p.path] ? <span className="adm-badge">customised</span> : <span className="adm-badge gray">built-in</span>}{" "}
                    {canSeo && <Link href="/admin/seo">Edit</Link>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
