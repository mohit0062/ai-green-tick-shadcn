import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";

export default async function ContentList() {
  await requirePageSession("content.read");
  const rows = await listSectionsAdmin();
  return (
    <>
      <h1>Content sections</h1>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Section</th>
              <th>Page</th>
              <th>State</th>
              <th>Last published</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <td>
                  <Link href={`/admin/content/${r.key}`}>{r.label}</Link> <small>({r.key})</small>
                </td>
                <td>{r.page}</td>
                <td>
                  {r.published ? <span className="adm-badge">published</span> : <span className="adm-badge gray">defaults</span>}{" "}
                  {r.hasDraft && <span className="adm-badge gray">draft</span>}
                </td>
                <td>{r.publishedAt ? new Date(r.publishedAt).toLocaleString() : "never"}</td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={4}>No sections are registered yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
