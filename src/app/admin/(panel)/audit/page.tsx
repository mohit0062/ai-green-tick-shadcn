import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { listAudit } from "@/lib/server/audit";

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ before?: string }> }) {
  await requirePageSession("audit.read");
  const { before } = await searchParams;
  const rows = listAudit({ before: Number(before) || undefined, limit: 50 });
  return (
    <>
      <h1>Audit log</h1>
      <p>Every change is recorded here. Entries cannot be edited or deleted.</p>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Who</th>
              <th>Action</th>
              <th>What changed</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.at).toLocaleString()}</td>
                <td>{r.user_email ?? "-"}</td>
                <td>
                  <code>{r.action}</code>
                </td>
                <td>
                  {r.summary}
                  {(r.before_json || r.after_json) && (
                    <details>
                      <summary>Before / after</summary>
                      <pre>{`before: ${r.before_json ?? "-"}\nafter: ${r.after_json ?? "-"}`}</pre>
                    </details>
                  )}
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={4}>No entries.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {rows.length === 50 && <Link href={`/admin/audit?before=${rows[rows.length - 1].id}`}>Older entries</Link>}
    </>
  );
}
