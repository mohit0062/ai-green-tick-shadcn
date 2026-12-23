import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getSubmission } from "@/lib/server/forms/store";
import { FormsActions } from "@/components/forms/admin-forms-actions";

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

  return (
    <>
      <p>
        <Link href="/admin/forms">Back to all submissions</Link>
      </p>
      <h1>
        Submission #{row.id} ({row.form === "demo" ? "Book a demo" : "Contact"})
      </h1>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <tbody>
            <tr>
              <th>Received</th>
              <td>{new Date(row.created_at).toLocaleString()}</td>
            </tr>
            <tr>
              <th>Agreed to updates</th>
              <td>{row.consent ? "Yes" : "No"}</td>
            </tr>
            {Object.entries(fields).map(([k, val]) => (
              <tr key={k}>
                <th>{k}</th>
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
