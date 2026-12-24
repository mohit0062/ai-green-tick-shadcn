import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { getSubmission } from "@/lib/server/forms/store";
import { FormsActions } from "@/components/forms/admin-forms-actions";
import { When } from "@/components/admin/when";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@/components/ui/table";

export default async function SubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  const s = await requirePageSession("forms.read");
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  let row;
  try {
    row = await getSubmission(id);
  } catch {
    notFound();
  }
  let fields: Record<string, unknown> = {};
  try {
    fields = JSON.parse(row.data_json);
  } catch {}
  // Field names come from the form code (for example "companySize"). Show them as words.
  const nice = (k: string) => k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());
  const extra = Object.entries(fields).filter(([k]) => !["name", "email", "phone"].includes(k));

  return (
    <>
      <PageHeader
        title={row.name}
        description={
          <>
            {row.form === "demo" ? "Book a demo form" : "Contact form"}, <When iso={row.created_at} />. Read the details, then mark it as replied.
          </>
        }
      />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <CardTitle>What they wrote</CardTitle>
            <CardDescription>Everything the visitor filled in.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                <TableRow>
                  <TableHead scope="row">Email</TableHead>
                  <TableCell className="wrap-anywhere">
                    <a href={`mailto:${row.email}`} className="text-[#047857] underline underline-offset-2">
                      {row.email}
                    </a>
                  </TableCell>
                </TableRow>
                {row.phone && (
                  <TableRow>
                    <TableHead scope="row">Phone</TableHead>
                    <TableCell>{row.phone}</TableCell>
                  </TableRow>
                )}
                <TableRow>
                  <TableHead scope="row">OK to send updates</TableHead>
                  <TableCell>{row.consent ? "Yes" : "No"}</TableCell>
                </TableRow>
                {extra.map(([k, val]) => (
                  <TableRow key={k}>
                    <TableHead scope="row">{nice(k)}</TableHead>
                    <TableCell className="wrap-anywhere whitespace-pre-wrap">{Array.isArray(val) ? val.join(", ") : String(val ?? "")}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        {s.user.permissions.has("forms.manage") && <FormsActions id={row.id} status={row.status} />}
      </div>
    </>
  );
}
