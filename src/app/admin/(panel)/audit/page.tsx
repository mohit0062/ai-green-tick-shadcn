import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { listAudit } from "@/lib/server/audit";
import { When } from "@/components/admin/when";

// Action names come from the code ("content.publish"). Show them as words.
const words = (a: string) => a.replace(/[._]+/g, " ").replace(/^./, (c) => c.toUpperCase());

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ before?: string }> }) {
  await requirePageSession("audit.read");
  const { before } = await searchParams;
  const rows = listAudit({ before: Number(before) || undefined, limit: 50 });
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Change history</h1>
          <p>Every change is written down here, with who made it. Entries cannot be edited or deleted.</p>
        </div>
      </div>
      {rows.length === 0 ? (
        <div className="adm-empty">
          <strong>Nothing has changed yet.</strong>
          <p>Changes show up here as soon as someone saves or publishes.</p>
        </div>
      ) : (
        <div className="adm-card adm-scroll" style={{ padding: 0 }}>
          <table className="adm-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Who</th>
                <th>What happened</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>
                    <When iso={r.at} />
                  </td>
                  <td>{r.user_email ?? "-"}</td>
                  <td>
                    <span className="adm-badge gray">{words(r.action)}</span> {r.summary}
                    {(r.before_json || r.after_json) && (
                      <details>
                        <summary>Show before and after</summary>
                        <pre>{`Before: ${r.before_json ?? "-"}\nAfter: ${r.after_json ?? "-"}`}</pre>
                      </details>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {rows.length === 50 && (
        <p style={{ marginTop: 16 }}>
          <Link href={`/admin/audit?before=${rows[rows.length - 1].id}`}>Show older changes</Link>
        </p>
      )}
    </>
  );
}
