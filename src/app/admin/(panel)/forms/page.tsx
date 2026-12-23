import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { countUnread, listSubmissions } from "@/lib/server/forms/store";
import { FORM_KEYS, STATUSES } from "@/lib/server/forms/schemas";

const PAGE = 50;
const FORM_LABEL: Record<string, string> = { contact: "Contact", demo: "Book a demo" };

type Q = { form?: string; status?: string; before?: string };

function href(q: Q) {
  const p = new URLSearchParams();
  if (q.form) p.set("form", q.form);
  if (q.status) p.set("status", q.status);
  if (q.before) p.set("before", q.before);
  const s = p.toString();
  return `/admin/forms${s ? "?" + s : ""}`;
}

export default async function FormsPage({ searchParams }: { searchParams: Promise<Q> }) {
  const s = await requirePageSession("forms.read");
  const q = await searchParams;
  const rows = listSubmissions({ form: q.form, status: q.status, before: Number(q.before) || undefined, limit: PAGE });
  const unread = countUnread();
  const exp = new URLSearchParams();
  if (q.form) exp.set("form", q.form);
  if (q.status) exp.set("status", q.status);

  return (
    <>
      <h1>Form data</h1>
      <p>
        Messages from the Contact and Book a demo forms. {unread} new. No email is sent when a message arrives, so check this page.
      </p>
      <div className="adm-card">
        <div className="adm-row" style={{ marginTop: 0 }}>
          <Link href={href({ status: q.status })}>All forms</Link>
          {FORM_KEYS.map((f) => (
            <Link key={f} href={href({ form: f, status: q.status })}>
              {FORM_LABEL[f]}
            </Link>
          ))}
          <span>|</span>
          <Link href={href({ form: q.form })}>Any status</Link>
          {STATUSES.map((st) => (
            <Link key={st} href={href({ form: q.form, status: st })}>
              {st}
            </Link>
          ))}
          {s.user.permissions.has("forms.export") && (
            <a href={`/api/admin/forms/export${exp.toString() ? "?" + exp.toString() : ""}`}>Download CSV</a>
          )}
        </div>
      </div>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Received</th>
              <th>Form</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.created_at).toLocaleString()}</td>
                <td>{FORM_LABEL[r.form] ?? r.form}</td>
                <td>{r.name}</td>
                <td>{r.email}</td>
                <td>{r.phone}</td>
                <td>
                  <span className={r.status === "new" ? "adm-badge" : "adm-badge gray"}>{r.status}</span>
                </td>
                <td>
                  <Link href={`/admin/forms/${r.id}`}>Open</Link>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={7}>No submissions.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {rows.length === PAGE && <Link href={href({ form: q.form, status: q.status, before: String(rows[rows.length - 1].id) })}>Older submissions</Link>}
    </>
  );
}
