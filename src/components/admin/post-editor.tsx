"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { EllipsisIcon, EyeIcon, SaveIcon, SendIcon, Trash2Icon, TriangleAlertIcon, UndoIcon } from "lucide-react";
import { errText, useAdmin, useApi } from "./client";
import { cleanBody, PostBodyEditor } from "./post-body-editor";
import { POST_KINDS } from "./post-kinds";
import { ImageField } from "./image-field";
import { PageHeader } from "./page-header";
import { When } from "./when";
import { emptyContent, slugify, type PostContent, type PostType } from "@/lib/server/posts-schema";
import type { PostFull, PostVersion } from "@/lib/server/posts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

type Note = { kind: "ok" | "err"; text: string } | null;

const snapshot = (slug: string, c: PostContent, tags: string) => JSON.stringify({ slug, c: { ...c, body: cleanBody(c.body), tags: splitTags(tags) } });
const splitTags = (s: string) => [...new Set(s.split(",").map((t) => t.trim()).filter(Boolean))].slice(0, 10);

/** The write screen for one blog post or case study. `initial` is null for a new one. */
export function PostEditor({ type, initial }: { type: PostType; initial: PostFull | null }) {
  const kind = POST_KINDS[type];
  const router = useRouter();
  const api = useApi();
  const { csrf, permissions } = useAdmin();
  const can = (p: string) => permissions.includes(p);
  const canEdit = can("posts.edit");
  const isCase = type === "case_study";

  const [post, setPost] = useState<PostFull | null>(initial);
  const [c, setC] = useState<PostContent>(initial?.draft ?? emptyContent());
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [tags, setTags] = useState((initial?.draft.tags ?? []).join(", "));
  const [saved, setSaved] = useState(snapshot(initial?.slug ?? "", initial?.draft ?? emptyContent(), (initial?.draft.tags ?? []).join(", ")));
  const [note, setNote] = useState<Note>(null);
  const [busy, setBusy] = useState(false);
  const [versions, setVersions] = useState<PostVersion[] | null>(null);
  const previewForm = useRef<HTMLFormElement>(null);

  const dirty = snapshot(slug, c, tags) !== saved;
  const live = post?.status === "published";
  const set = <K extends keyof PostContent>(k: K, val: PostContent[K]) => setC((x) => ({ ...x, [k]: val }));

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || e.defaultPrevented) return;
      if (!window.confirm("You have changes that are not saved. Leave this page anyway?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty]);

  const fail = (what: string, r: Parameters<typeof errText>[0]) => setNote({ kind: "err", text: `${what} ${errText(r)}` });
  const adopt = (p: PostFull) => {
    setPost(p);
    setC(p.draft);
    setSlug(p.slug);
    setTags(p.draft.tags.join(", "));
    setSaved(snapshot(p.slug, p.draft, p.draft.tags.join(", ")));
  };

  async function save(): Promise<PostFull | null> {
    const content = { ...c, body: cleanBody(c.body), tags: splitTags(tags) };
    if (!content.title.trim()) {
      setNote({ kind: "err", text: "Not saved. Write a title first." });
      return null;
    }
    setBusy(true);
    const r = post ? await api<PostFull>(`/api/admin/posts/${post.id}`, "PUT", { slug, content }) : await api<PostFull>("/api/admin/posts", "POST", { type, slug, content });
    setBusy(false);
    if (!r.ok) {
      fail("Not saved.", r);
      return null;
    }
    const isNew = !post;
    adopt(r.data);
    setNote({ kind: "ok", text: "Draft saved." });
    if (isNew) router.replace(`${kind.base}/${r.data.id}`);
    return r.data;
  }

  async function publish() {
    if (!confirm(`Publish now? Visitors will see this ${kind.one} on your site.`)) return;
    const p = dirty || !post ? await save() : post;
    if (!p) return;
    setBusy(true);
    const r = await api<PostFull>(`/api/admin/posts/${p.id}/publish`, "POST", {});
    setBusy(false);
    if (!r.ok) return fail("Saved as a draft, but not published.", r);
    setPost(r.data);
    setNote({ kind: "ok", text: "Published. Visitors see it now." });
    if (versions) loadVersions(p.id);
  }

  async function unpublish() {
    if (!post || !confirm(`Take this ${kind.one} off the site? Your text is kept as a draft.`)) return;
    setBusy(true);
    const r = await api<PostFull>(`/api/admin/posts/${post.id}/unpublish`, "POST");
    setBusy(false);
    if (!r.ok) return fail("Not taken off the site.", r);
    setPost(r.data);
    setNote({ kind: "ok", text: "It is off the site now. The draft is kept." });
  }

  async function trash() {
    if (!post || !confirm(`Move this ${kind.one} to the trash? It leaves your site. You can restore it from the trash later.`)) return;
    setBusy(true);
    const r = await api(`/api/admin/posts/${post.id}`, "DELETE");
    setBusy(false);
    if (!r.ok) return fail("Not moved to the trash.", r);
    setSaved(snapshot(slug, c, tags));
    router.push(kind.base);
  }

  async function loadVersions(id = post?.id) {
    if (!id) return;
    const r = await api<PostVersion[]>(`/api/admin/posts/${id}/versions`);
    if (r.ok) setVersions(r.data);
    else fail("Could not load the history.", r);
  }

  async function rollback(v: PostVersion) {
    if (!post || !confirm(`Go back to version ${v.versionNo}? It goes live now, as a new version. Nothing is lost.`)) return;
    setBusy(true);
    const r = await api<PostFull>(`/api/admin/posts/${post.id}/rollback`, "POST", { versionId: v.id });
    setBusy(false);
    if (!r.ok) return fail("Could not go back.", r);
    adopt(r.data);
    setNote({ kind: "ok", text: `Went back to version ${v.versionNo}.` });
    loadVersions(post.id);
  }

  const status = note?.kind === "err"
    ? { badge: "destructive" as const, name: "Problem", text: note.text }
    : dirty
      ? { badge: "outline" as const, name: "Not saved", text: "You have changes that are not saved yet." }
      : note
        ? { badge: live ? ("default" as const) : ("outline" as const), name: live ? "Live" : "Draft", text: note.text }
        : !post
          ? { badge: "secondary" as const, name: "New", text: `Write your ${kind.one}, then save it as a draft.` }
          : live
            ? { badge: "default" as const, name: "Live", text: post.hasChanges ? "Live. You saved newer changes that visitors do not see yet." : "Visitors see this." }
            : { badge: "outline" as const, name: "Draft", text: "Visitors do not see this yet." };

  const slugChangedLive = Boolean(live && post && slug !== post.slug);

  return (
    <>
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 md:p-6">
        <PageHeader
          title={post ? `Edit ${kind.one}` : `New ${kind.one}`}
          description={isCase ? "Tell the story of one customer. Save a draft any time. It shows on your site only after you press Publish." : "Write your article. Save a draft any time. It shows on your site only after you press Publish."}
        />
        {note?.kind === "err" && (
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertDescription>{note.text}</AlertDescription>
          </Alert>
        )}
        {!canEdit && (
          <Alert>
            <AlertDescription>You can read this {kind.one} but not change it.</AlertDescription>
          </Alert>
        )}

        <fieldset disabled={!canEdit || busy} className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
          <Card>
            <CardHeader>
              <CardTitle>Write</CardTitle>
              <CardDescription>The title, the address and the main picture.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="p-title">Title</FieldLabel>
                  <Input
                    id="p-title"
                    className="h-9"
                    maxLength={160}
                    value={c.title}
                    onChange={(e) => {
                      set("title", e.target.value);
                      if (!slugTouched) setSlug(slugify(e.target.value));
                    }}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="p-slug">Address</FieldLabel>
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-sm text-muted-foreground">{kind.site}/</span>
                    <Input
                      id="p-slug"
                      className="h-9"
                      maxLength={80}
                      value={slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                      }}
                    />
                  </div>
                  <FieldDescription>{kind.slugHelp}. It is made from the title. Small letters, numbers and dashes only.</FieldDescription>
                  {slugChangedLive && <p className="m-0 text-sm text-destructive">This one is live. After you save, the old address stops working.</p>}
                </Field>
                <ImageField id="p-cover" label="Main picture" value={c.cover} onChange={(s) => set("cover", s)} help="Shown at the top and in the list." />
                <Field>
                  <FieldLabel htmlFor="p-coveralt">Describe the main picture (for people who cannot see it)</FieldLabel>
                  <Input id="p-coveralt" className="h-9" maxLength={200} value={c.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="p-excerpt">Short summary</FieldLabel>
                  <Textarea id="p-excerpt" rows={3} maxLength={400} value={c.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
                  <FieldDescription>Two lines that show in the list and under the title.</FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Main text</CardTitle>
              <CardDescription>Build the {kind.one} from blocks. Use Bold, Italic and Link inside a paragraph.</CardDescription>
            </CardHeader>
            <CardContent>
              <PostBodyEditor value={c.body} onChange={(b) => set("body", b)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{isCase ? "About the customer" : "About this post"}</CardTitle>
              <CardDescription>{isCase ? "Short facts shown next to the story." : "Who wrote it and what it is about."}</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                {isCase && (
                  <>
                    <Field>
                      <FieldLabel htmlFor="p-client">Customer name</FieldLabel>
                      <Input id="p-client" className="h-9" maxLength={120} value={c.clientName} onChange={(e) => set("clientName", e.target.value)} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="p-industry">Industry</FieldLabel>
                      <Input id="p-industry" className="h-9" maxLength={80} value={c.industry} onChange={(e) => set("industry", e.target.value)} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="p-results">Result in one line</FieldLabel>
                      <Input id="p-results" className="h-9" maxLength={300} value={c.results} onChange={(e) => set("results", e.target.value)} />
                    </Field>
                  </>
                )}
                <Field>
                  <FieldLabel htmlFor="p-author">Author</FieldLabel>
                  <Input id="p-author" className="h-9" maxLength={100} value={c.author} onChange={(e) => set("author", e.target.value)} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="p-category">Topic</FieldLabel>
                  <Input id="p-category" className="h-9" maxLength={60} value={c.category} onChange={(e) => set("category", e.target.value)} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="p-tags">Tags</FieldLabel>
                  <Input id="p-tags" className="h-9" value={tags} onChange={(e) => setTags(e.target.value)} />
                  <FieldDescription>Separate with commas. Up to 10.</FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Search engines</CardTitle>
              <CardDescription>What Google shows for this page. If you leave these empty, the title and summary are used.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="p-seot">Search title</FieldLabel>
                  <Input id="p-seot" className="h-9" maxLength={70} value={c.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="p-seod">Search description</FieldLabel>
                  <Textarea id="p-seod" rows={3} maxLength={200} value={c.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </fieldset>

        {post && (
          <Card className="gap-0 py-0">
            <Accordion
              className="px-4"
              onValueChange={(v) => {
                if (v.length && !versions) loadVersions();
              }}
            >
              <AccordionItem value="history">
                <AccordionTrigger className="py-3.5 text-base hover:no-underline">History and undo</AccordionTrigger>
                <AccordionContent className="pb-4">
                  {!versions ? (
                    <p className="m-0 text-sm text-muted-foreground">Loading...</p>
                  ) : versions.length === 0 ? (
                    <p className="m-0 text-sm text-muted-foreground">Nothing was published yet. Every publish is kept here, so you can go back.</p>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Version</TableHead>
                          <TableHead>When</TableHead>
                          <TableHead>By</TableHead>
                          <TableHead>
                            <span className="sr-only">Action</span>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {versions.map((v) => (
                          <TableRow key={v.id}>
                            <TableCell>{v.versionNo}</TableCell>
                            <TableCell className="whitespace-nowrap">
                              <When iso={v.createdAt} />
                            </TableCell>
                            <TableCell className="max-w-32 truncate">{v.authorEmail ?? "-"}</TableCell>
                            <TableCell>
                              {can("posts.publish") && (
                                <Button variant="outline" size="sm" disabled={busy} onClick={() => rollback(v)}>
                                  <UndoIcon data-icon="inline-start" />
                                  Go back to this
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        )}
      </div>

      {post && (
        <form ref={previewForm} method="post" action="/api/preview" target="_blank" hidden>
          <input type="hidden" name="action" value="enter" />
          <input type="hidden" name="path" value={`${kind.site}/${post.slug}`} />
          <input type="hidden" name="_csrf" value={csrf} />
        </form>
      )}

      <div className="adm-publishbar flex flex-wrap items-center justify-between gap-3 border-t bg-background px-4 py-3 shadow-[0_-4px_16px_rgb(15_23_42/0.05)] md:px-6">
        <div className="flex min-w-0 items-center gap-2" role={note?.kind === "err" ? "alert" : "status"}>
          <Badge variant={status.badge}>{status.name}</Badge>
          <span className="min-w-0 text-sm text-foreground">{status.text}</span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {post && can("posts.delete") && (
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="lg" />}>
                <EllipsisIcon data-icon="inline-start" />
                More
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="end" className="w-64 min-w-64">
                <DropdownMenuGroup>
                  {live && can("posts.publish") && <DropdownMenuItem onClick={unpublish}>Take it off the site</DropdownMenuItem>}
                  <DropdownMenuItem variant="destructive" disabled={busy} onClick={trash}>
                    <Trash2Icon />
                    Move to the trash
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {post && (
            <Button type="button" variant="outline" size="lg" disabled={dirty} title={dirty ? "Save the draft first" : undefined} onClick={() => previewForm.current?.requestSubmit()}>
              <EyeIcon data-icon="inline-start" />
              Preview
            </Button>
          )}
          {canEdit && (
            <Button type="button" variant="outline" size="lg" disabled={busy || (!dirty && Boolean(post))} onClick={save}>
              <SaveIcon data-icon="inline-start" />
              Save draft
            </Button>
          )}
          {can("posts.publish") && canEdit && (
            <Button type="button" size="lg" disabled={busy || (!dirty && live && !post?.hasChanges)} onClick={publish}>
              <SendIcon data-icon="inline-start" />
              Publish
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
