import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getSubmission } from "@/lib/server/forms/store";
import { FormsActions } from "@/components/forms/admin-forms-actions";
import { When } from "@/components/admin/when";

export default async function SubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  const s = await requirePageSession("forms.read");
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  let row;
  try {
    row = getSubmission(id);
  } catch {
    notFound();
  }
  let fields: Record<string, unknown> = {};
  try {
    fields = JSON.parse(row.data_json);
  } catch {}
  // Field names come from the form code (for example "companySize"). Show them as words.
  const nice = (k: string) => k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());

  return (
    <>
      <p className="adm-crumbs">
        <Link href="/admin/forms">Messages</Link> › {row.name}
      </p>
      <div className="adm-head">
        <div>
          <h1>{row.name}</h1>
          <p>
            {row.form === "demo" ? "Book a demo form" : "Contact form"}, <When iso={row.created_at} />
          </p>
        </div>
      </div>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <tbody>
            <tr>
              <th scope="row">Email</th>
              <td>
                <a href={`mailto:${row.email}`}>{row.email}</a>
              </td>
            </tr>
            {row.phone && (
              <tr>
                <th scope="row">Phone</th>
                <td>{row.phone}</td>
              </tr>
            )}
            <tr>
              <th scope="row">OK to send updates</th>
              <td>{row.consent ? "Yes" : "No"}</td>
            </tr>
            {Object.entries(fields)
              .filter(([k]) => !["name", "email", "phone"].includes(k))
              .map(([k, val]) => (
                <tr key={k}>
                  <th scope="row">{nice(k)}</th>
                  <td style={{ whiteSpace: "pre-wrap" }}>{Array.isArray(val) ? val.join(", ") : String(val ?? "")}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {s.user.permissions.has("forms.manage") && <FormsActions id={row.id} status={row.status} />}
    </>
  );
}
