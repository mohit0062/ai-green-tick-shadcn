"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FileTextIcon, SearchIcon } from "lucide-react";
import { When } from "./when";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Row = { key: string; label: string; page: string; hasDraft: boolean; published: boolean; publishedAt: string | null };

/** "Book a Demo" -> "book-a-demo", "Product: Chatbot" -> "product-chatbot" (same ids as the SEO page keys). */
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function StatusBadge({ r }: { r: Row }) {
  if (r.hasDraft) return <Badge variant="outline">Draft</Badge>;
  if (r.published) return <Badge>Live</Badge>;
  return <Badge variant="secondary">Built-in</Badge>;
}

function Published({ r }: { r: Row }) {
  return r.published ? (
    <>
      Published <When iso={r.publishedAt} />
    </>
  ) : (
    <>Showing the built-in text</>
  );
}

export function ContentList({ rows, page }: { rows: Row[]; page?: string }) {
  const [q, setQ] = useState("");
  const [onlyDrafts, setOnlyDrafts] = useState(false);

  // Pages in the order the registry lists them, Home first.
  const pages = useMemo(() => {
    const m = new Map<string, { slug: string; name: string; n: number; drafts: number }>();
    for (const r of rows) {
      const s = slug(r.page);
      const e = m.get(s) ?? { slug: s, name: r.page, n: 0, drafts: 0 };
      e.n += 1;
      if (r.hasDraft) e.drafts += 1;
      m.set(s, e);
    }
    return [...m.values()].sort((a, b) => (a.slug === "home" ? -1 : b.slug === "home" ? 1 : 0));
  }, [rows]);

  const all = page === "all";
  const current = all ? undefined : (pages.find((p) => p.slug === page) ?? pages[0]);
  const term = q.trim().toLowerCase();
  const searching = term.length > 0;
  // A search looks at every page; otherwise only the chosen page shows.
  const showPageColumn = all || searching;
  const shown = useMemo(
    () =>
      rows.filter(
        (r) =>
          (!onlyDrafts || r.hasDraft) &&
          (searching ? `${r.page} ${r.label}`.toLowerCase().includes(term) : all || slug(r.page) === current?.slug),
      ),
    [rows, onlyDrafts, searching, term, all, current],
  );
  const drafts = rows.filter((r) => r.hasDraft).length;
  const title = searching ? "Search results" : all ? "All pages" : `${current?.name ?? ""} page`;

  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Pick a page" className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible">
        {pages.map((p) => {
          const active = !all && p.slug === current?.slug;
          return (
            <Button
              key={p.slug}
              nativeButton={false}
              size="sm"
              variant={active ? "default" : "outline"}
              className="shrink-0"
              render={<Link href={`/admin/content?page=${p.slug}`} scroll={false} aria-current={active ? "page" : undefined} />}
            >
              {p.name} ({p.n})
            </Button>
          );
        })}
        <Button
          nativeButton={false}
          size="sm"
          variant={all ? "default" : "outline"}
          className="shrink-0"
          render={<Link href="/admin/content?page=all" scroll={false} aria-current={all ? "page" : undefined} />}
        >
          All pages ({rows.length})
        </Button>
      </nav>

      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            {searching ? `${shown.length} found on all pages.` : `${shown.length} ${shown.length === 1 ? "section" : "sections"}, in the order they appear on the page.`} Pick one to change its words,
            buttons and pictures.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div role="search" className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-0 flex-1 basis-60 sm:max-w-sm">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="content-q" className="sr-only">
                Find a section on any page
              </label>
              <Input id="content-q" type="search" className="h-9 pl-8" placeholder="Find a section on any page" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <ToggleGroup aria-label="Which sections to show">
              <ToggleGroupItem pressed={!onlyDrafts} onClick={() => setOnlyDrafts(false)}>
                All
              </ToggleGroupItem>
              <ToggleGroupItem pressed={onlyDrafts} onClick={() => setOnlyDrafts(true)}>
                Drafts only ({drafts})
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {shown.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FileTextIcon />
                </EmptyMedia>
                <EmptyTitle>{rows.length ? "Nothing matches." : "No sections can be edited yet."}</EmptyTitle>
                <EmptyDescription>
                  {!rows.length ? "Sections appear here as soon as the site registers them." : onlyDrafts && !searching ? "This page has no drafts." : "Try a shorter word, or clear the search."}
                </EmptyDescription>
              </EmptyHeader>
              {rows.length > 0 && (
                <EmptyContent>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setQ("");
                      setOnlyDrafts(false);
                    }}
                  >
                    Clear the search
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
                      <TableHead>Section</TableHead>
                      {showPageColumn && <TableHead>Page</TableHead>}
                      <TableHead>Status</TableHead>
                      <TableHead>Last published</TableHead>
                      <TableHead className="text-right">
                        <span className="sr-only">Action</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {shown.map((r) => (
                      <TableRow key={r.key}>
                        <TableCell className="font-medium">
                          <Link href={`/admin/content/${r.key}`} className="text-foreground no-underline hover:underline">
                            {r.label}
                          </Link>
                        </TableCell>
                        {showPageColumn && <TableCell>{r.page}</TableCell>}
                        <TableCell>
                          <StatusBadge r={r} />
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          <Published r={r} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button nativeButton={false} variant="outline" render={<Link href={`/admin/content/${r.key}`} />}>
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                {shown.map((r) => (
                  <li key={r.key}>
                    <Card size="sm" className="ring-1">
                      <CardHeader>
                        <CardTitle>{r.label}</CardTitle>
                        <CardDescription>
                          {showPageColumn && <>{r.page} page. </>}
                          <Published r={r} />
                        </CardDescription>
                        <CardAction>
                          <StatusBadge r={r} />
                        </CardAction>
                      </CardHeader>
                      <CardContent>
                        <Button nativeButton={false} variant="outline" className="w-full" render={<Link href={`/admin/content/${r.key}`} />}>
                          Edit
                        </Button>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
