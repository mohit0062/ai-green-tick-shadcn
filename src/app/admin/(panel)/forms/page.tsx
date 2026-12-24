import Link from "next/link";
import { DownloadIcon, InboxIcon, SearchIcon } from "lucide-react";
import { requirePageSession } from "@/lib/server/page";
import { countUnread, listSubmissions } from "@/lib/server/forms/store";
import { FORM_KEYS, STATUSES } from "@/lib/server/forms/schemas";
import { When } from "@/components/admin/when";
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

function StatusBadge({ status }: { status: string }) {
  const label = STATUS_LABEL[status] ?? status;
  if (status === "new") return <Badge>{label}</Badge>;
  if (status === "spam") return <Badge variant="destructive">{label}</Badge>;
  return <Badge variant="secondary">{label}</Badge>;
}

export default async function FormsPage({ searchParams }: { searchParams: Promise<Q> }) {
  const s = await requirePageSession("forms.read");
  const q = await searchParams;
  const term = (q.q ?? "").trim().toLowerCase().slice(0, 100);
  // shortcut: a search looks through the newest 1000 messages only. Move it into the SQL query if the inbox grows past that.
  const fetched = await listSubmissions({ form: q.form, status: q.status, before: Number(q.before) || undefined, limit: term ? 1000 : PAGE });
  const rows = term ? fetched.filter((r) => `${r.name} ${r.email} ${r.phone}`.toLowerCase().includes(term)) : fetched;
  const unread = await countUnread();
  const exp = new URLSearchParams();
  if (q.form) exp.set("form", q.form);
  if (q.status) exp.set("status", q.status);
  const filtered = Boolean(q.form || q.status || term);

  return (
    <>
      <PageHeader
        title="Messages"
        description={`From your Contact and Book a demo forms. ${unread ? `${unread} ${unread === 1 ? "is" : "are"} new.` : "Nothing new."} No email is sent when a message arrives, so check here.`}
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
          <CardTitle>Inbox</CardTitle>
          <CardDescription>Newest first. Use the filters to find a message.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <form role="search" action="/admin/forms" method="get" className="flex flex-wrap items-center gap-2">
              {q.form && <input type="hidden" name="form" value={q.form} />}
              {q.status && <input type="hidden" name="status" value={q.status} />}
              <div className="relative min-w-0 flex-1 basis-60 sm:max-w-sm">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <label htmlFor="msg-q" className="sr-only">
                  Search by name, email or phone
                </label>
                <Input id="msg-q" type="search" name="q" className="h-9 pl-8" defaultValue={q.q ?? ""} placeholder="Search name, email or phone" maxLength={100} />
              </div>
              <Button type="submit" variant="outline">
                Search
              </Button>
            </form>
            <div className="flex flex-wrap items-center gap-3">
              <ToggleGroup aria-label="Show messages with this status">
                <ToggleGroupItem pressed={!q.status} render={<Link href={href({ form: q.form, q: q.q })} />}>
                  All
                </ToggleGroupItem>
                {STATUSES.map((st) => (
                  <ToggleGroupItem key={st} pressed={q.status === st} render={<Link href={href({ form: q.form, status: st, q: q.q })} />}>
                    {STATUS_LABEL[st]}
                    {st === "new" && unread > 0 && <span className="rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">{unread}</span>}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <ToggleGroup aria-label="Show messages from this form">
                <ToggleGroupItem pressed={!q.form} render={<Link href={href({ status: q.status, q: q.q })} />}>
                  All forms
                </ToggleGroupItem>
                {FORM_KEYS.map((f) => (
                  <ToggleGroupItem key={f} pressed={q.form === f} render={<Link href={href({ form: f, status: q.status, q: q.q })} />}>
                    {FORM_LABEL[f]}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>

          {rows.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <InboxIcon />
                </EmptyMedia>
                <EmptyTitle>{filtered ? "No messages match." : "No messages yet."}</EmptyTitle>
                <EmptyDescription>{filtered ? "Try another filter, or clear the search." : "When someone fills in your Contact or Book a demo form, the message shows up here."}</EmptyDescription>
              </EmptyHeader>
              {filtered && (
                <EmptyContent>
                  <Button nativeButton={false} variant="outline" render={<Link href="/admin/forms" />}>
                    Show all messages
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
                      <TableHead>Status</TableHead>
                      <TableHead>From</TableHead>
                      <TableHead>Form</TableHead>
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
                          <StatusBadge status={r.status} />
                        </TableCell>
                        <TableCell>
                          <span className="block font-medium text-foreground">{r.name}</span>
                          <span className="block text-xs text-muted-foreground">{r.email}</span>
                        </TableCell>
                        <TableCell>{FORM_LABEL[r.form] ?? r.form}</TableCell>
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
                          <StatusBadge status={r.status} />
                        </CardAction>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3">
                        <p className="m-0 text-xs text-muted-foreground">
                          {FORM_LABEL[r.form] ?? r.form}. <When iso={r.created_at} />
                        </p>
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
          {!term && rows.length === PAGE && (
            <div>
              <Button nativeButton={false} variant="outline" render={<Link href={href({ form: q.form, status: q.status, before: String(rows[rows.length - 1].id) })} />}>
                Show older messages
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
