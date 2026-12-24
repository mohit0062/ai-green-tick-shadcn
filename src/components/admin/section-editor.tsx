"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDownIcon, ArrowUpIcon, CircleCheckIcon, EllipsisIcon, XIcon, EyeIcon, MonitorIcon, PlusIcon, SaveIcon, SendIcon, SmartphoneIcon, Trash2Icon, TriangleAlertIcon } from "lucide-react";
import { errText, useAdmin, useApi } from "./client";
import type { FieldDef } from "@/lib/cms/schema";
import { ImageField } from "./image-field";
import { PageHeader } from "./page-header";
import { When } from "./when";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Data = {
  key: string;
  label: string;
  page: string;
  fields: FieldDef[];
  defaults: Record<string, unknown>;
  draft: Record<string, unknown> | null;
  published: Record<string, unknown> | null;
  publishedAt: string | null;
};
type Version = { id: number; versionNo: number; kind: string; note: string; authorEmail: string | null; createdAt: string };
type Obj = Record<string, unknown>;
type Note = { kind: "ok" | "err"; text: string } | null;
type State = "builtin" | "draft" | "live";

function blank(fields: FieldDef[]): Obj {
  const empty = (f: FieldDef): unknown =>
    f.type === "list" ? [] : f.type === "boolean" ? false : f.type === "number" ? (f.min ?? 0) : f.type === "select" ? (f.options[0]?.value ?? "") : "";
  return Object.fromEntries(fields.map((f) => [f.name, empty(f)]));
}

function move<T>(a: T[], from: number, to: number) {
  const b = [...a];
  const [x] = b.splice(from, 1);
  b.splice(to, 0, x);
  return b;
}

export function FieldInput({ f, value, onChange, id }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void; id: string }) {
  if (f.type === "list") {
    const items = Array.isArray(value) ? (value as Obj[]) : [];
    return (
      <div role="group" aria-label={f.label} className="flex flex-col gap-3">
        {items.length === 0 && <p className="m-0 text-sm text-muted-foreground">Nothing here yet.</p>}
        {items.map((it, i) => (
          <Card size="sm" key={i} className="bg-muted/40 ring-1">
            <CardHeader className="grid-cols-[1fr_auto] items-center">
              <CardTitle>
                {f.label} {i + 1}
              </CardTitle>
              <div className="flex items-center gap-1">
                <Button type="button" variant="outline" size="icon-sm" aria-label={`Move ${f.label} ${i + 1} up`} disabled={i === 0} onClick={() => onChange(move(items, i, i - 1))}>
                  <ArrowUpIcon />
                </Button>
                <Button type="button" variant="outline" size="icon-sm" aria-label={`Move ${f.label} ${i + 1} down`} disabled={i === items.length - 1} onClick={() => onChange(move(items, i, i + 1))}>
                  <ArrowDownIcon />
                </Button>
                <Button type="button" variant="destructive" size="icon-sm" aria-label={`Remove ${f.label} ${i + 1}`} onClick={() => onChange(items.filter((_, j) => j !== i))}>
                  <Trash2Icon />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <FieldGroup className="gap-4">
                {f.fields.map((sub) => (
                  <FieldInput
                    key={sub.name}
                    id={`${id}-${i}-${sub.name}`}
                    f={sub}
                    value={it[sub.name]}
                    onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [sub.name]: v } : x)))}
                  />
                ))}
              </FieldGroup>
            </CardContent>
          </Card>
        ))}
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" disabled={items.length >= (f.max ?? 50)} onClick={() => onChange([...items, blank(f.fields)])}>
            <PlusIcon data-icon="inline-start" />
            Add another
          </Button>
          {items.length >= (f.max ?? 50) && <span className="text-xs text-muted-foreground">You reached the limit of {f.max ?? 50}.</span>}
        </div>
      </div>
    );
  }
  if (f.type === "boolean")
    return (
      <Field orientation="horizontal">
        <div className="flex min-w-0 flex-col gap-1">
          <FieldLabel htmlFor={id}>{f.label}</FieldLabel>
          {f.help && <FieldDescription>{f.help}</FieldDescription>}
        </div>
        <Switch id={id} checked={value === true} onCheckedChange={(v) => onChange(v)} />
      </Field>
    );
  if (f.type === "select")
    return (
      <Field>
        <FieldLabel htmlFor={id}>{f.label}</FieldLabel>
        <Select items={f.options} value={typeof value === "string" ? value : ""} onValueChange={(v) => onChange(v)}>
          <SelectTrigger id={id} className="h-9 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {f.options.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {f.help && <FieldDescription>{f.help}</FieldDescription>}
      </Field>
    );
  if (f.type === "number")
    return (
      <Field>
        <FieldLabel htmlFor={id}>{f.label}</FieldLabel>
        <Input
          id={id}
          type="number"
          className="h-9"
          min={f.min}
          max={f.max}
          step={f.integer ? 1 : "any"}
          value={typeof value === "number" ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        />
        {f.help && <FieldDescription>{f.help}</FieldDescription>}
      </Field>
    );
  const text = typeof value === "string" ? value : "";
  if (f.type === "image") return <ImageField id={id} label={f.label} value={text} onChange={onChange} help={f.help ?? "Choose a picture from your library, or paste its web address."} />;
  const help =
    f.type === "richtext"
      ? "Put [[double brackets]] around words to show them in green. Put **two stars** around words to make them bold."
      : f.type === "link"
        ? "Start with https://, or write a page of this site such as /pricing."
        : f.help;
  return (
    <Field>
      <FieldLabel htmlFor={id}>{f.label}</FieldLabel>
      {f.type === "textarea" || f.type === "richtext" ? (
        <Textarea id={id} value={text} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input id={id} type="text" className="h-9" value={text} onChange={(e) => onChange(e.target.value)} />
      )}
      {help && <FieldDescription>{help}</FieldDescription>}
    </Field>
  );
}

export const GROUP_HELP: Record<string, string> = {
  "Words and settings": "The titles and text of this section.",
  Pictures: "Choose a picture from your library. Upload new ones on the Pictures screen.",
  "Buttons and links": "Where a button or link takes the visitor.",
};

/** Folds the flat field list into a few plain-word groups. The order of the first field in each group is kept. */
export function groupFields(fields: FieldDef[]) {
  const groups: { title: string; fields: FieldDef[] }[] = [];
  const add = (title: string, f: FieldDef) => {
    const g = groups.find((x) => x.title === title);
    if (g) g.fields.push(f);
    else groups.push({ title, fields: [f] });
  };
  for (const f of fields) {
    if (f.type === "list") add(f.label, f);
    else if (f.type === "image") add("Pictures", f);
    else if (f.type === "link") add("Buttons and links", f);
    else add("Words and settings", f);
  }
  return groups;
}

export function SectionEditor({ initial, previewPath = "/" }: { initial: Data; previewPath?: string }) {
  const api = useApi();
  const { csrf, permissions } = useAdmin();
  const can = (p: string) => permissions.includes(p);
  const [data, setData] = useState(initial);
  const start = (initial.draft ?? initial.published ?? initial.defaults) as Obj;
  const [form, setForm] = useState<Obj>(start);
  const [saved, setSaved] = useState<string>(JSON.stringify(start));
  const [state, setState] = useState<State>(initial.draft ? "draft" : initial.published ? "live" : "builtin");
  const [note, setNote] = useState<Note>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [versions, setVersions] = useState<Version[] | null>(null);
  const [showJson, setShowJson] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [busy, setBusy] = useState(false);
  const [phone, setPhone] = useState(false);
  const previewForm = useRef<HTMLFormElement>(null);
  const base = `/api/admin/content/${encodeURIComponent(data.key)}`;
  const groups = useMemo(() => groupFields(data.fields), [data.fields]);
  const dirty = !showJson && JSON.stringify(form) !== saved;
  const canPreview = can("content.read");

  // The live page is the real site in draft mode. It shows the last saved draft, so it reloads after every save.
  const reloadPreview = () => previewForm.current?.requestSubmit();
  useEffect(() => {
    if (canPreview) reloadPreview();
  }, [canPreview]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Leaving through a link of the admin (menu, breadcrumb) with unsaved changes asks first.
  useEffect(() => {
    if (!dirty) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || e.defaultPrevented) return;
      if (!window.confirm("You have changes that are not saved. Leave this page anyway?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [dirty]);

  // A short pop-up in plain words after Save, Publish or a problem.
  const [toast, setToast] = useState<Note>(null);
  useEffect(() => {
    if (!note) return;
    setToast(note);
    const t = setTimeout(() => setToast(null), note.kind === "err" ? 9000 : 4000);
    return () => clearTimeout(t);
  }, [note]);

  const fail = (what: string, r: Parameters<typeof errText>[0]) => setNote({ kind: "err", text: `${what} ${errText(r)} Check the fields and try again.` });

  const content = () => {
    if (!showJson) return form;
    try {
      return JSON.parse(jsonText);
    } catch {
      setNote({ kind: "err", text: "Not saved. The advanced text is not valid JSON. Fix the brackets and quotes, or go back to the form." });
      return null;
    }
  };

  async function save(): Promise<boolean> {
    const c = content();
    if (c === null) return false;
    setBusy(true);
    const r = await api<Data>(base, "PUT", { content: c });
    setBusy(false);
    if (!r.ok) {
      fail("Not saved.", r);
      return false;
    }
    setData(r.data);
    setForm(c);
    setSaved(JSON.stringify(c));
    setState("draft");
    setSavedAt(new Date().toISOString());
    setNote({ kind: "ok", text: "Draft saved." });
    reloadPreview();
    return true;
  }

  async function publish() {
    if (!confirm("Publish now? Visitors will see this text on the live site.")) return;
    if (!(await save())) return;
    setBusy(true);
    const r = await api(base + "/publish", "POST", {});
    setBusy(false);
    if (!r.ok) return fail("Saved as a draft, but not published.", r);
    setData((d) => ({ ...d, published: form, publishedAt: new Date().toISOString() }));
    setState("live");
    setNote({ kind: "ok", text: "Published. Visitors see it now." });
    if (versions) loadVersions();
  }

  async function loadVersions() {
    const r = await api<Version[]>(base + "/versions");
    if (r.ok) setVersions(r.data);
    else fail("Could not load the history.", r);
  }

  async function rollback(v: Version) {
    if (!confirm(`Go back to version ${v.versionNo}? It goes live now, as a new version. Nothing is lost.`)) return;
    setBusy(true);
    const r = await api(base + "/rollback", "POST", { versionId: v.id });
    setBusy(false);
    if (!r.ok) return fail("Could not go back.", r);
    const fresh = await api<Data>(base);
    if (fresh.ok) {
      const next = (fresh.data.draft ?? fresh.data.published ?? fresh.data.defaults) as Obj;
      setData(fresh.data);
      setForm(next);
      setSaved(JSON.stringify(next));
      setState(fresh.data.draft ? "draft" : fresh.data.published ? "live" : "builtin");
      setShowJson(false);
      reloadPreview();
    }
    setNote({ kind: "ok", text: `Went back to version ${v.versionNo}.` });
    loadVersions();
  }

  async function removeMine() {
    if (!confirm("Remove your draft and the published text of this section? The site goes back to its built-in text. The history is kept.")) return;
    setBusy(true);
    const r = await api(base, "DELETE");
    setBusy(false);
    if (!r.ok) return fail("Not removed.", r);
    setData({ ...data, draft: null, published: null, publishedAt: null });
    setForm(data.defaults);
    setSaved(JSON.stringify(data.defaults));
    setState("builtin");
    setNote({ kind: "ok", text: "Removed. The site uses its built-in text." });
    reloadPreview();
  }

  const status =
    note?.kind === "err"
      ? { badge: "destructive" as const, name: "Problem", text: note.text }
      : dirty
        ? { badge: "outline" as const, name: "Not saved", text: "You have changes that are not saved yet." }
        : note?.kind === "ok"
          ? { badge: state === "live" ? ("default" as const) : ("outline" as const), name: state === "live" ? "Live" : "Draft", text: state === "live" ? note.text : `${note.text} Visitors still see the old text.` }
          : state === "draft"
            ? { badge: "outline" as const, name: "Draft", text: "A draft is saved. Visitors still see the old text." }
            : state === "live"
              ? { badge: "default" as const, name: "Live", text: "Visitors see this text." }
              : { badge: "secondary" as const, name: "Built-in", text: "Visitors see the built-in text. Change it, save, then publish." };

  return (
    <>
      <div className="adm-editor">
        <div className="adm-editor-form">
          <PageHeader title={data.label} description={`On the ${data.page} page. Change the words here. The page on the right shows how it looks.`} />
          {note?.kind === "err" && (
            <Alert variant="destructive" className="mb-4">
              <TriangleAlertIcon />
              <AlertDescription>{note.text}</AlertDescription>
            </Alert>
          )}
          {showJson ? (
            <Card>
              <CardHeader>
                <CardTitle>Advanced: edit as text</CardTitle>
                <CardDescription>All of this section as text (JSON). Only change this if you know what it is.</CardDescription>
              </CardHeader>
              <CardContent>
                <Field>
                  <FieldLabel htmlFor="json">Section as text</FieldLabel>
                  <Textarea id="json" className="min-h-80" value={jsonText} onChange={(e) => setJsonText(e.target.value)} />
                </Field>
              </CardContent>
            </Card>
          ) : (
            <Card className="gap-0 py-0">
              <Accordion multiple defaultValue={[groups[0]?.title ?? ""]} className="px-4">
                {groups.map((g) => {
                  const list = g.fields.length === 1 && g.fields[0].type === "list" ? (value(form, g.fields[0]) as unknown[]).length : null;
                  return (
                    <AccordionItem key={g.title} value={g.title}>
                      <AccordionTrigger className="py-3.5 text-base hover:no-underline">
                        {g.title}
                        {list !== null ? ` (${list})` : ""}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        {GROUP_HELP[g.title] && <p className="m-0 mb-4 text-sm text-muted-foreground">{GROUP_HELP[g.title]}</p>}
                        <FieldGroup>
                          {g.fields.map((f) => (
                            <FieldInput key={f.name} id={`f-${f.name}`} f={f} value={form[f.name]} onChange={(v) => setForm({ ...form, [f.name]: v })} />
                          ))}
                        </FieldGroup>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </Card>
          )}

          <Card className="mt-4 gap-0 py-0">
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
                    <Empty className="p-4">
                      <EmptyHeader>
                        <EmptyTitle>Nothing was published yet.</EmptyTitle>
                        <EmptyDescription>Every publish is kept here, so you can go back.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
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
                              {can("content.publish") && (
                                <Button variant="outline" size="sm" disabled={busy} onClick={() => rollback(v)}>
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
        </div>

        <div className="adm-preview">
          <div className="adm-preview-sticky">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <Badge>Live preview</Badge>
              <ToggleGroup aria-label="Preview size">
                <ToggleGroupItem pressed={!phone} onClick={() => setPhone(false)}>
                  <MonitorIcon className="size-3.5" />
                  Desktop
                </ToggleGroupItem>
                <ToggleGroupItem pressed={phone} onClick={() => setPhone(true)}>
                  <SmartphoneIcon className="size-3.5" />
                  Phone
                </ToggleGroupItem>
              </ToggleGroup>
              <span className="text-xs text-muted-foreground">Shows your last saved draft. Save to update it.</span>
            </div>
            {canPreview ? (
              <div className={`adm-preview-frame${phone ? " phone" : ""}`}>
                <div className="bg-muted px-3.5 py-2 text-xs text-muted-foreground">Your site: {previewPath}</div>
                <iframe name="adm-preview-frame" title={`Preview of ${data.label}`} />
              </div>
            ) : (
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>Preview is not available for your role.</EmptyTitle>
                  <EmptyDescription>Ask a super admin if you need to see drafts.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
            <form ref={previewForm} method="post" action="/api/preview" target="adm-preview-frame" hidden>
              <input type="hidden" name="action" value="enter" />
              <input type="hidden" name="path" value={previewPath} />
              <input type="hidden" name="_csrf" value={csrf} />
            </form>
          </div>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed right-4 bottom-24 left-4 z-50 flex justify-center sm:left-auto sm:justify-end">
          <div
            role={toast.kind === "err" ? "alert" : "status"}
            className={`pointer-events-auto flex max-w-md items-start gap-2 rounded-lg border bg-background px-4 py-3 text-sm text-foreground shadow-lg ${toast.kind === "err" ? "border-destructive" : "border-primary"}`}
          >
            {toast.kind === "err" ? <TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-destructive" /> : <CircleCheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />}
            <span className="min-w-0">{toast.text}</span>
            <button type="button" aria-label="Close message" onClick={() => setToast(null)} className="-my-2 -mr-3 ml-1 flex size-11 shrink-0 items-center justify-center rounded-md bg-transparent text-muted-foreground hover:text-foreground">
              <XIcon className="size-4" />
            </button>
          </div>
        </div>
      )}

      <div className="adm-publishbar flex flex-wrap items-center justify-between gap-3 border-t bg-background px-4 py-3 shadow-[0_-4px_16px_rgb(15_23_42/0.05)] md:px-6">
        <div className="flex min-w-0 items-center gap-2" role={note?.kind === "err" ? "alert" : "status"}>
          <Badge variant={status.badge}>{status.name}</Badge>
          <span className="min-w-0 text-sm text-foreground">
            {status.text}
            {savedAt && note?.kind === "ok" && (
              <span className="ml-1 text-xs text-muted-foreground">
                <When iso={savedAt} />
              </span>
            )}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="lg" />}>
              <EllipsisIcon data-icon="inline-start" />
              More
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" className="w-64 min-w-64">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => {
                    if (!showJson) setJsonText(JSON.stringify(form, null, 2));
                    else {
                      const c = content();
                      if (c === null) return;
                      setForm(c);
                    }
                    setShowJson(!showJson);
                  }}
                >
                  {showJson ? "Back to the form" : "Advanced: edit as text"}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    if (confirm("Replace what is in the form with the built-in text? Nothing changes until you save.")) setForm(data.defaults);
                  }}
                >
                  Fill with built-in text
                </DropdownMenuItem>
              </DropdownMenuGroup>
              {can("content.delete") && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem variant="destructive" disabled={busy} onClick={removeMine}>
                      <Trash2Icon />
                      Remove my text
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          {canPreview && (
            <form method="post" action="/api/preview" target="_blank" className="m-0 contents">
              <input type="hidden" name="action" value="enter" />
              <input type="hidden" name="path" value={previewPath} />
              <input type="hidden" name="_csrf" value={csrf} />
              <Button type="submit" variant="outline" size="lg">
                <EyeIcon data-icon="inline-start" />
                Preview on site
              </Button>
            </form>
          )}
          {can("content.edit") && (
            <Button type="button" variant="outline" size="lg" disabled={busy || !dirty} onClick={save}>
              <SaveIcon data-icon="inline-start" />
              Save draft
            </Button>
          )}
          {can("content.publish") && (
            <Button type="button" size="lg" disabled={busy || (!dirty && state === "live")} onClick={publish}>
              <SendIcon data-icon="inline-start" />
              Publish
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

function value(form: Obj, f: FieldDef) {
  const v = form[f.name];
  return Array.isArray(v) ? v : [];
}
