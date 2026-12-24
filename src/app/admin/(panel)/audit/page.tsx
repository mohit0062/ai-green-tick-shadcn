import Link from "next/link";
import { HistoryIcon } from "lucide-react";
import { requirePageSession } from "@/lib/server/page";
import { listAudit } from "@/lib/server/audit";
import { When } from "@/components/admin/when";
import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Action names come from the code ("content.publish"). Show them as words.
const words = (a: string) => a.replace(/[._]+/g, " ").replace(/^./, (c) => c.toUpperCase());

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ before?: string }> }) {
  await requirePageSession("audit.read");
  const { before } = await searchParams;
  const rows = await listAudit({ before: Number(before) || undefined, limit: 50 });
  const detail = (r: (typeof rows)[number]) =>
    r.before_json || r.after_json ? (
      <details className="mt-1">
        <summary className="cursor-pointer text-xs text-muted-foreground">Show before and after</summary>
        <pre>{`Before: ${r.before_json ?? "-"}\nAfter: ${r.after_json ?? "-"}`}</pre>
      </details>
    ) : null;
  return (
    <>
      <PageHeader title="Change history" description="Every change is written down here, with who made it. Entries cannot be edited or deleted." />
      {rows.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HistoryIcon />
            </EmptyMedia>
            <EmptyTitle>Nothing has changed yet.</EmptyTitle>
            <EmptyDescription>Changes show up here as soon as someone saves or publishes.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Latest changes</CardTitle>
            <CardDescription>Newest first.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>When</TableHead>
                    <TableHead>Who</TableHead>
                    <TableHead>What happened</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="whitespace-nowrap">
                        <When iso={r.at} />
                      </TableCell>
                      <TableCell>{r.user_email ?? "-"}</TableCell>
                      <TableCell className="whitespace-normal">
                        <Badge variant="secondary" className="mr-2">
                          {words(r.action)}
                        </Badge>
                        {r.summary}
                        {detail(r)}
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
                      <CardTitle className="wrap-anywhere">{r.summary}</CardTitle>
                      <CardDescription className="wrap-anywhere">
                        {r.user_email ?? "-"}. <When iso={r.at} />
                      </CardDescription>
                      <CardAction>
                        <Badge variant="secondary">{words(r.action)}</Badge>
                      </CardAction>
                    </CardHeader>
                    {detail(r) && <CardContent>{detail(r)}</CardContent>}
                  </Card>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
      {rows.length === 50 && (
        <div className="mt-4">
          <Button nativeButton={false} variant="outline" render={<Link href={`/admin/audit?before=${rows[rows.length - 1].id}`} />}>
            Show older changes
          </Button>
        </div>
      )}
    </>
  );
}
