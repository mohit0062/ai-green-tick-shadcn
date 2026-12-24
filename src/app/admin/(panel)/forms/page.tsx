import Link from "next/link";
import { DownloadIcon, InboxIcon, SearchIcon } from "lucide-react";
import { requirePageSession } from "@/lib/server/page";
import { assignableUsers, countUnread, leadCampaigns, listSubmissions, type SubmissionRow } from "@/lib/server/forms/store";
import { FORM_KEYS, STAGE_LABEL, STATUSES, type FormStatus } from "@/lib/server/forms/schemas";
import { dayLabel, inr } from "@/lib/admin/money";
import { When } from "@/components/admin/when";
import { NativeSelect } from "@/components/admin/native-select";
import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const PAGE = 50;
const FORM_LABEL: Record<string, string> = { contact: "Contact", demo: "Book a demo" };

type Q = { form?: string; status?: string; owner?: string; campaign?: string; from?: string; to?: string; before?: string; q?: string };
const KEYS = ["form", "status", "owner", "campaign", "from", "to", "q", "before"] as const;

function href(q: Q) {
  const p = new URLSearchParams();
  for (const k of KEYS) if (q[k]) p.set(k, q[k]!);
  const s = p.toString();
  return `/admin/forms${s ? "?" + s : ""}`;
}

function StageBadge({ status }: { status: string }) {
  const label = STAGE_LABEL[status as FormStatus] ?? status;
  if (status === "new") return <Badge>{label}</Badge>;
  if (status === "spam" || status === "lost") return <Badge variant="destructive">{label}</Badge>;
  return <Badge variant="secondary">{label}</Badge>;
}

/** True when the follow-up day has passed and the lead is still open. */
const overdue = (r: SubmissionRow) => !!r.follow_up_on && r.follow_up_on < new Date().toISOString().slice(0, 10) && !["won", "lost", "spam"].includes(r.status);

function Follow({ r }: { r: SubmissionRow }) {
  if (!r.follow_up_on) return <span className="text-muted-foreground">-</span>;
  return (
    <span className="whitespace-nowrap">
      {dayLabel(r.follow_up_on)} {overdue(r) && <Badge variant="destructive">Late</Badge>}
    </span>
  );
}

export default async function FormsPage({ searchParams }: { searchParams: Promise<Q> }) {
  const s = await requirePageSession("forms.read");
  const q = await searchParams;
  const [rows, unread, users, campaigns] = await Promise.all([
    listSubmissions({ ...q, before: Number(q.before) || undefined, limit: PAGE }),
    countUnread(),
    assignableUsers(),
    leadCampaigns(),
  ]);
  const exp = new URLSearchParams();
  for (const k of KEYS) if (k !== "before" && q[k]) exp.set(k, q[k]!);
  const filtered = Boolean(q.form || q.status || q.owner || q.campaign || q.from || q.to || q.q);

  return (
    <>
      <PageHeader
        title="Leads"
        description={`People who filled in your Contact or Book a demo form. ${unread ? `${unread} ${unread === 1 ? "is" : "are"} new.` : "Nothing new."} Move each lead through the stages, give it an owner, and note what it is worth.`}
        actions={
          s.user.permissions.has("forms.export") ? (
            <Button nativeButton={false} variant="outline" render={<a href={`/api/admin/forms/export${exp.toString() ? "?" + exp.toString() : ""}`} />}>
              <DownloadIcon data-icon="inline-start" />
              Download spreadsheet
            </Button>
          ) : undefined
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>All leads</CardTitle>
          <CardDescription>Newest first. Use the filters to find a lead. The spreadsheet follows the same filters.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form role="search" action="/admin/forms" method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative h-9 self-end sm:col-span-2">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="ld-q" className="sr-only">
                Search by name, email or phone
              </label>
              <Input id="ld-q" type="search" name="q" className="h-9 pl-8" defaultValue={q.q ?? ""} placeholder="Search name, email or phone" maxLength={100} />
            </div>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              Stage
              <NativeSelect name="status" defaultValue={q.status ?? ""}>
                <option value="">All stages</option>
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {STAGE_LABEL[st]}
                  </option>
                ))}
              </NativeSelect>
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              Owner
              <NativeSelect name="owner" defaultValue={q.owner ?? ""}>
                <option value="">Anyone</option>
                <option value="none">Nobody yet</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </NativeSelect>
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              Campaign
              <NativeSelect name="campaign" defaultValue={q.campaign ?? ""}>
                <option value="">All campaigns</option>
                <option value="none">No campaign</option>
                {campaigns.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </NativeSelect>
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              Form
              <NativeSelect name="form" defaultValue={q.form ?? ""}>
                <option value="">All forms</option>
                {FORM_KEYS.map((f) => (
                  <option key={f} value={f}>
                    {FORM_LABEL[f]}
                  </option>
                ))}
              </NativeSelect>
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              From day
              <Input type="date" name="from" className="h-8" defaultValue={q.from ?? ""} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              To day
              <Input type="date" name="to" className="h-8" defaultValue={q.to ?? ""} />
            </label>
            <div className="flex items-end gap-2">
              <Button type="submit">Show</Button>
              {filtered && (
                <Button nativeButton={false} variant="outline" render={<Link href="/admin/forms" />}>
                  Clear
                </Button>
              )}
            </div>
          </form>
          <ToggleGroup aria-label="Quick stage filter">
            <ToggleGroupItem pressed={!q.status} render={<Link href={href({ ...q, status: undefined, before: undefined })} />}>
              All
            </ToggleGroupItem>
            {STATUSES.map((st) => (
              <ToggleGroupItem key={st} pressed={q.status === st} render={<Link href={href({ ...q, status: st, before: undefined })} />}>
                {STAGE_LABEL[st]}
                {st === "new" && unread > 0 && <span className="rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">{unread}</span>}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          {rows.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <InboxIcon />
                </EmptyMedia>
                <EmptyTitle>{filtered ? "No leads match." : "No leads yet."}</EmptyTitle>
                <EmptyDescription>{filtered ? "Try other filters, or clear them." : "When someone fills in your Contact or Book a demo form, the lead shows up here."}</EmptyDescription>
              </EmptyHeader>
              {filtered && (
                <EmptyContent>
                  <Button nativeButton={false} variant="outline" render={<Link href="/admin/forms" />}>
                    Show all leads
                  </Button>
                </EmptyContent>
              )}
            </Empty>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Stage</TableHead>
                      <TableHead>From</TableHead>
                      <TableHead>Campaign</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Follow up</TableHead>
                      <TableHead className="text-right">Value</TableHead>
                      <TableHead>When</TableHead>
                      <TableHead className="text-right">
                        <span className="sr-only">Open</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((r) => (
                      <TableRow key={r.id} data-state={r.status === "new" ? "selected" : undefined}>
                        <TableCell>
                          <StageBadge status={r.status} />
                        </TableCell>
                        <TableCell>
                          <span className="block font-medium text-foreground">{r.name}</span>
                          <span className="block text-xs text-muted-foreground">
                            {r.email} · {FORM_LABEL[r.form] ?? r.form}
                          </span>
                        </TableCell>
                        <TableCell className="text-xs">
                          <span className="block text-foreground">{r.campaign || "-"}</span>
                          <span className="block text-muted-foreground">{r.source}</span>
                        </TableCell>
                        <TableCell>{r.owner_name ?? <span className="text-muted-foreground">Nobody yet</span>}</TableCell>
                        <TableCell>
                          <Follow r={r} />
                        </TableCell>
                        <TableCell className="text-right whitespace-nowrap">{r.deal_value != null ? inr(r.deal_value) : <span className="text-muted-foreground">-</span>}</TableCell>
                        <TableCell className="whitespace-nowrap">
                          <When iso={r.created_at} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button nativeButton={false} variant={r.status === "new" ? "default" : "outline"} render={<Link href={`/admin/forms/${r.id}`} />}>
                            {r.status === "new" ? "Read" : "Open"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                {rows.map((r) => (
                  <li key={r.id}>
                    <Card size="sm" className="ring-1">
                      <CardHeader>
                        <CardTitle className="wrap-anywhere">{r.name}</CardTitle>
                        <CardDescription className="wrap-anywhere">{r.email}</CardDescription>
                        <CardAction>
                          <StageBadge status={r.status} />
                        </CardAction>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3">
                        <p className="m-0 text-xs text-muted-foreground">
                          {FORM_LABEL[r.form] ?? r.form}. <When iso={r.created_at} />
                        </p>
                        <dl className="m-0 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                          <dt className="text-muted-foreground">Owner</dt>
                          <dd className="m-0">{r.owner_name ?? "Nobody yet"}</dd>
                          <dt className="text-muted-foreground">Campaign</dt>
                          <dd className="m-0 wrap-anywhere">{r.campaign || "-"}</dd>
                          <dt className="text-muted-foreground">Follow up</dt>
                          <dd className="m-0">
                            <Follow r={r} />
                          </dd>
                          <dt className="text-muted-foreground">Value</dt>
                          <dd className="m-0">{r.deal_value != null ? inr(r.deal_value) : "-"}</dd>
                        </dl>
                        <Button nativeButton={false} variant={r.status === "new" ? "default" : "outline"} className="w-full" render={<Link href={`/admin/forms/${r.id}`} />}>
                          {r.status === "new" ? "Read" : "Open"}
                        </Button>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
          {rows.length === PAGE && (
            <div>
              <Button nativeButton={false} variant="outline" render={<Link href={href({ ...q, before: String(rows[rows.length - 1].id) })} />}>
                Show older leads
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
