import { notFound } from "next/navigation";
import { requirePageSession } from "@/lib/server/page";
import { assignableUsers, getSubmission } from "@/lib/server/forms/store";
import { dayLabel } from "@/lib/admin/money";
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

  const users = await assignableUsers();
  const touches = [
    { label: "First visit", t: row.first_touch },
    { label: "Latest visit", t: row.last_touch },
  ];
  const TOUCH_LABEL: [string, string][] = [
    ["utm_source", "Source"],
    ["utm_medium", "Medium"],
    ["utm_campaign", "Campaign"],
    ["utm_term", "Keyword"],
    ["utm_content", "Ad version"],
    ["gclid", "Google ad click"],
    ["fbclid", "Facebook ad click"],
    ["landing", "First page seen"],
    ["referrer", "Came from"],
  ];

  return (
    <>
      <PageHeader
        title={row.name}
        description={
          <>
            {row.form === "demo" ? "Book a demo form" : "Contact form"}, <When iso={row.created_at} />. Read the details, then move it to the next stage.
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
        <div className="flex flex-col gap-4">
          <FormsActions
            lead={{ id: row.id, status: row.status, assigned_to: row.assigned_to, follow_up_on: row.follow_up_on, deal_value: row.deal_value, notes: row.notes }}
            users={users}
            canEdit={s.user.permissions.has("leads.edit")}
            canDelete={s.user.permissions.has("forms.manage")}
          />
          <Card>
            <CardHeader>
              <CardTitle>Where they came from</CardTitle>
              <CardDescription>
                {row.campaign ? `Credited to campaign "${row.campaign}" from ${row.source}.` : `No campaign. Source: ${row.source || "not known"}.`}
                {row.follow_up_on ? ` Follow up on ${dayLabel(row.follow_up_on)}.` : ""}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {touches.every((x) => !x.t) ? (
                <p className="m-0 text-sm text-muted-foreground">No visit details were saved for this lead.</p>
              ) : (
                touches.map(({ label, t }) =>
                  t ? (
                    <div key={label} className="mb-3 last:mb-0">
                      <p className="m-0 mb-1 text-xs font-medium text-muted-foreground">{label}</p>
                      <Table>
                        <TableBody>
                          {TOUCH_LABEL.filter(([k]) => t[k as keyof typeof t]).map(([k, l]) => (
                            <TableRow key={k}>
                              <TableHead scope="row">{l}</TableHead>
                              <TableCell className="wrap-anywhere">{t[k as keyof typeof t]}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : null,
                )
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
