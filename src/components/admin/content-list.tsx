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

export function ContentList({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [onlyDrafts, setOnlyDrafts] = useState(false);
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return rows.filter((r) => (!onlyDrafts || r.hasDraft) && (!term || `${r.page} ${r.label}`.toLowerCase().includes(term)));
  }, [rows, q, onlyDrafts]);
  const drafts = rows.filter((r) => r.hasDraft).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>All sections</CardTitle>
        <CardDescription>
          {shown.length} of {rows.length} shown. Pick one to change its words, buttons and pictures.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div role="search" className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-0 flex-1 basis-60 sm:max-w-sm">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="content-q" className="sr-only">
              Find a page or section
            </label>
            <Input id="content-q" type="search" className="h-9 pl-8" placeholder="Find a page or section" value={q} onChange={(e) => setQ(e.target.value)} />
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
              <EmptyDescription>{rows.length ? "Try a shorter word, or clear the search." : "Sections appear here as soon as the site registers them."}</EmptyDescription>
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
                    <TableHead>Page</TableHead>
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
                      <TableCell>{r.page}</TableCell>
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
                        {r.page} page. <Published r={r} />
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
  );
}
