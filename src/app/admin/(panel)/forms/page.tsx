import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { countUnread, listSubmissions } from "@/lib/server/forms/store";
import { FORM_KEYS, STATUSES } from "@/lib/server/forms/schemas";
import { When } from "@/components/admin/when";

const PAGE = 50;
const FORM_LABEL: Record<string, string> = { contact: "Contact", demo: "Book a demo" };
// "handled" is the stored value. People see "Replied".
const STATUS_LABEL: Record<string, string> = { new: "New", read: "Read", handled: "Replied", spam: "Spam" };

type Q = { form?: string; status?: string; before?: string; q?: string };

function href(q: Q) {
  const p = new URLSearchParams();
  if (q.form) p.set("form", q.form);
  if (q.status) p.set("status", q.status);
  if (q.q) p.set("q", q.q);
  if (q.before) p.set("before", q.before);
  const s = p.toString();
  return `/admin/forms${s ? "?" + s : ""}`;
}

export default async function FormsPage({ searchParams }: { searchParams: Promise<Q> }) {
  const s = await requirePageSession("forms.read");
  const q = await searchParams;
  const term = (q.q ?? "").trim().toLowerCase().slice(0, 100);
  // shortcut: a search looks through the newest 1000 messages only. Move it into the SQL query if the inbox grows past that.
  const fetched = listSubmissions({ form: q.form, status: q.status, before: Number(q.before) || undefined, limit: term ? 1000 : PAGE });
  const rows = term ? fetched.filter((r) => `${r.name} ${r.email} ${r.phone}`.toLowerCase().includes(term)) : fetched;
  const unread = countUnread();
  const exp = new URLSearchParams();
  if (q.form) exp.set("form", q.form);
  if (q.status) exp.set("status", q.status);
  const filtered = Boolean(q.form || q.status || term);

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Messages</h1>
          <p>From your Contact and Book a demo forms. {unread ? `${unread} ${unread === 1 ? "is" : "are"} new.` : "Nothing new."} No email is sent when a message arrives, so check here.</p>
        </div>
        {s.user.permissions.has("forms.export") && (
          <a className="adm-btn sec" href={`/api/admin/forms/export${exp.toString() ? "?" + exp.toString() : ""}`}>
            Download spreadsheet
          </a>
        )}
      </div>

      <form className="adm-search" role="search" action="/admin/forms" method="get">
        {q.form && <input type="hidden" name="form" value={q.form} />}
        {q.status && <input type="hidden" name="status" value={q.status} />}
        <label htmlFor="msg-q" className="adm-sr">
          Search by name, email or phone
        </label>
        <input id="msg-q" type="search" name="q" defaultValue={q.q ?? ""} placeholder="Search name, email or phone" maxLength={100} />
        <button type="submit" className="sec">
          Search
        </button>
      </form>

      <div className="adm-pills" role="group" aria-label="Show messages with this status">
        <Link className="adm-pill" aria-current={!q.status ? "true" : undefined} href={href({ form: q.form, q: q.q })}>
          All
        </Link>
        {STATUSES.map((st) => (
          <Link key={st} className="adm-pill" aria-current={q.status === st ? "true" : undefined} href={href({ form: q.form, status: st, q: q.q })}>
            {STATUS_LABEL[st]}
            {st === "new" && unread > 0 && <span className="adm-count">{unread}</span>}
          </Link>
        ))}
      </div>
      <div className="adm-pills" role="group" aria-label="Show messages from this form">
        <Link className="adm-pill" aria-current={!q.form ? "true" : undefined} href={href({ status: q.status, q: q.q })}>
          All forms
        </Link>
        {FORM_KEYS.map((f) => (
          <Link key={f} className="adm-pill" aria-current={q.form === f ? "true" : undefined} href={href({ form: f, status: q.status, q: q.q })}>
            {FORM_LABEL[f]}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="adm-empty">
          <strong>{filtered ? "No messages match." : "No messages yet."}</strong>
          <p>{filtered ? "Try another filter, or clear the search." : "When someone fills in your Contact or Book a demo form, the message shows up here."}</p>
          {filtered && (
            <div className="adm-row">
              <Link className="adm-btn sec" href="/admin/forms">
                Show all messages
              </Link>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="adm-scroll adm-table-wide">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>From</th>
                  <th>Form</th>
                  <th>When</th>
                  <th>
                    <span className="adm-sr">Open</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className={r.status === "new" ? "is-new" : undefined}>
                    <td>
                      <span className={r.status === "new" ? "adm-badge" : "adm-badge gray"}>{STATUS_LABEL[r.status] ?? r.status}</span>
                    </td>
                    <td>
                      <strong style={{ color: "var(--adm-ink)" }}>{r.name}</strong>
                      <br />
                      <small>{r.email}</small>
                    </td>
                    <td>{FORM_LABEL[r.form] ?? r.form}</td>
                    <td>
                      <When iso={r.created_at} />
                    </td>
                    <td>
                      <Link className="adm-btn sec" href={`/admin/forms/${r.id}`}>
                        {r.status === "new" ? "Read" : "Open"}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="adm-cards">
            {rows.map((r) => (
              <div key={r.id} className={`adm-msgcard${r.status === "new" ? " is-new" : ""}`}>
                <span className={r.status === "new" ? "adm-badge" : "adm-badge gray"}>{STATUS_LABEL[r.status] ?? r.status}</span>
                <strong>{r.name}</strong>
                <small>{r.email}</small>
                <span>{FORM_LABEL[r.form] ?? r.form}</span>
                <small>
                  <When iso={r.created_at} />
                </small>
                <Link className="adm-btn sec" href={`/admin/forms/${r.id}`}>
                  {r.status === "new" ? "Read" : "Open"}
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
      {!term && rows.length === PAGE && (
        <p style={{ marginTop: 16 }}>
          <Link href={href({ form: q.form, status: q.status, before: String(rows[rows.length - 1].id) })}>Show older messages</Link>
        </p>
      )}
    </>
  );
}
