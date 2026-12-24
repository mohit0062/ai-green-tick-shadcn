import Link from "next/link";
import { requirePageSession } from "@/lib/server/page";
import { listSeoAdmin } from "@/lib/server/site-content";
import { SEO_PAGES } from "@/lib/cms/seo-pages";
import { SECTIONS } from "@/cms/registry";
import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function PagesList() {
  const s = await requirePageSession("content.read");
  const seo = await listSeoAdmin();
  const canSeo = s.user.permissions.has("seo.manage");
  const rows = SEO_PAGES.map((p) => ({
    ...p,
    n: SECTIONS.filter((x) => x.key.startsWith(p.key.replace(/-/g, "") + ".") || x.key.startsWith(p.key + ".")).length,
    changed: Boolean(seo[p.path]),
  }));
  const link = (p: (typeof rows)[number]) => (
    <a href={p.path} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-muted-foreground md:min-h-0">
      {p.path}
      <span className="sr-only"> (opens the live page in a new tab)</span>
    </a>
  );
  const actions = (p: (typeof rows)[number], full?: boolean) => (
    <div className={full ? "flex flex-col gap-2" : "flex flex-wrap items-center justify-end gap-2"}>
      {canSeo && (
        <Button nativeButton={false} variant="outline" className={full ? "w-full" : undefined} render={<Link href="/admin/seo" />}>
          Search appearance
        </Button>
      )}
      {p.n ? (
        <Button nativeButton={false} variant="outline" className={full ? "w-full" : undefined} render={<Link href={`/admin/content?page=${p.key}`} />}>
          {p.n === 1 ? "1 section" : `${p.n} sections`}
        </Button>
      ) : (
        <span className="text-xs text-muted-foreground">No editable text yet</span>
      )}
    </div>
  );
  return (
    <>
      <PageHeader title="Pages" description="Every page of your website, and what you can change on it." />
      <Card>
        <CardHeader>
          <CardTitle>Your website pages</CardTitle>
          <CardDescription>{rows.length} pages. Links open the live page in a new tab.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Page</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Search text</TableHead>
                  <TableHead className="text-right">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((p) => (
                  <TableRow key={p.key}>
                    <TableCell className="font-medium text-foreground">{p.label}</TableCell>
                    <TableCell>{link(p)}</TableCell>
                    <TableCell>{p.changed ? <Badge>Changed by you</Badge> : <Badge variant="secondary">Built-in</Badge>}</TableCell>
                    <TableCell>{actions(p)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
            {rows.map((p) => (
              <li key={p.key}>
                <Card size="sm" className="ring-1">
                  <CardHeader>
                    <CardTitle>{p.label}</CardTitle>
                    <CardDescription>{link(p)}</CardDescription>
                    <CardAction>{p.changed ? <Badge>Changed</Badge> : <Badge variant="secondary">Built-in</Badge>}</CardAction>
                  </CardHeader>
                  <CardContent>{actions(p, true)}</CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}
