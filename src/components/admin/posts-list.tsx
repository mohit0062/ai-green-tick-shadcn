import Link from "next/link";
import { FileTextIcon, PlusIcon, SearchIcon } from "lucide-react";
import { PageHeader } from "./page-header";
import { PostRowActions } from "./post-row-actions";
import { POST_KINDS } from "./post-kinds";
import { When } from "./when";
import { listPosts, type PostSummary } from "@/lib/server/posts";
import type { PostType } from "@/lib/server/posts-schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export type PostsQuery = { status?: string; q?: string };
const FILTERS = [
  { key: "", label: "All" },
  { key: "published", label: "Live" },
  { key: "draft", label: "Drafts" },
  { key: "trash", label: "Trash" },
];

function StatusBadge({ p }: { p: PostSummary }) {
  if (p.deleted) return <Badge variant="destructive">In trash</Badge>;
  if (p.status === "published") return <Badge>{p.hasChanges ? "Live, newer draft" : "Live"}</Badge>;
  return <Badge variant="outline">Draft</Badge>;
}

/** The list screen for one kind of post: search, status filter, New button. Rows open the editor. */
export async function PostsList({ type, query, canEdit }: { type: PostType; query: PostsQuery; canEdit: boolean }) {
  const kind = POST_KINDS[type];
  const status = FILTERS.some((f) => f.key === query.status) ? (query.status as "draft" | "published" | "trash" | undefined) || undefined : undefined;
  const q = (query.q ?? "").trim().slice(0, 100);
  const rows = await listPosts({ type, status, q });
  const href = (s: string) => `${kind.base}?${new URLSearchParams({ ...(s ? { status: s } : {}), ...(q ? { q } : {}) }).toString()}`;
  const filtered = Boolean(status || q);

  return (
    <>
      <PageHeader
        title={kind.many}
        description={type === "blog" ? "Write articles for your Blog page. A post shows on your site only after you publish it." : "Tell customer stories on your Case studies page. A story shows on your site only after you publish it."}
        actions={
          canEdit ? (
            <Button nativeButton={false} render={<Link href={`${kind.base}/new`} />}>
              <PlusIcon data-icon="inline-start" />
              New {kind.one}
            </Button>
          ) : undefined
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>All {kind.many.toLowerCase()}</CardTitle>
          <CardDescription>Most recently changed first.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form role="search" action={kind.base} method="get" className="flex flex-wrap items-center gap-2">
            {status && <input type="hidden" name="status" value={status} />}
            <div className="relative min-w-0 flex-1 basis-60 sm:max-w-sm">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="post-q" className="sr-only">
                Search by title or address
              </label>
              <Input id="post-q" type="search" name="q" className="h-9 pl-8" defaultValue={q} placeholder="Search by title" maxLength={100} />
            </div>
            <Button type="submit" variant="outline">
              Search
            </Button>
          </form>
          <ToggleGroup aria-label="Show posts with this status">
            {FILTERS.map((f) => (
              <ToggleGroupItem key={f.key} pressed={(status ?? "") === f.key} render={<Link href={href(f.key)} />}>
                {f.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          {rows.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FileTextIcon />
                </EmptyMedia>
                <EmptyTitle>{filtered ? "Nothing matches." : `No ${kind.many.toLowerCase()} yet.`}</EmptyTitle>
                <EmptyDescription>{filtered ? "Try another filter, or clear the search." : `Press "New ${kind.one}" to write the first one.`}</EmptyDescription>
              </EmptyHeader>
              {filtered ? (
                <EmptyContent>
                  <Button nativeButton={false} variant="outline" render={<Link href={kind.base} />}>
                    Show all
                  </Button>
                </EmptyContent>
              ) : canEdit ? (
                <EmptyContent>
                  <Button nativeButton={false} render={<Link href={`${kind.base}/new`} />}>
                    <PlusIcon data-icon="inline-start" />
                    New {kind.one}
                  </Button>
                </EmptyContent>
              ) : null}
            </Empty>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Changed</TableHead>
                      <TableHead className="text-right">
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="max-w-96">
                          <Link href={`${kind.base}/${p.id}`} className="block truncate font-medium text-foreground hover:underline">
                            {p.title || "(no title)"}
                          </Link>
                          <span className="block truncate text-xs text-muted-foreground">
                            {kind.site}/{p.slug}
                          </span>
                        </TableCell>
                        <TableCell>
                          <StatusBadge p={p} />
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          <When iso={p.updatedAt} />
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button nativeButton={false} variant="outline" render={<Link href={`${kind.base}/${p.id}`} />}>
                              {canEdit ? "Edit" : "Open"}
                            </Button>
                            <PostRowActions id={p.id} title={p.title} trashed={p.deleted} />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                {rows.map((p) => (
                  <li key={p.id}>
                    <Card size="sm" className="ring-1">
                      <CardHeader>
                        <CardTitle className="wrap-anywhere">{p.title || "(no title)"}</CardTitle>
                        <CardDescription className="wrap-anywhere">
                          {kind.site}/{p.slug}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <StatusBadge p={p} />
                          <When iso={p.updatedAt} />
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Button nativeButton={false} variant="outline" className="flex-1" render={<Link href={`${kind.base}/${p.id}`} />}>
                            {canEdit ? "Edit" : "Open"}
                          </Button>
                          <PostRowActions id={p.id} title={p.title} trashed={p.deleted} />
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
        </CardContent>
      </Card>
    </>
  );
}
