"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronsDownUpIcon, ChevronsUpDownIcon, EyeIcon, EyeOffIcon, MonitorIcon, SaveIcon, SendIcon, SmartphoneIcon, TriangleAlertIcon } from "lucide-react";
import { useAdmin, useApi, type ApiError } from "./client";
import type { FieldDef } from "@/lib/cms/schema";
import { SECTION_ANCHOR } from "@/lib/admin/pages";
import { FieldInput, GROUP_HELP, groupFields } from "./section-editor";
import { PageHeader } from "./page-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { FieldGroup } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Obj = Record<string, unknown>;
type Data = {
  key: string;
  label: string;
  page: string;
  fields: FieldDef[];
  defaults: Obj;
  draft: Obj | null;
  published: Obj | null;
};
type Sec = { data: Data; form: Obj; saved: string; hasDraft: boolean; problems: string[] };

const startOf = (d: Data) => (d.draft ?? d.published ?? d.defaults) as Obj;
/** A draft waits to go live only when it differs from what is published (a published draft is kept as the working copy). */
const waiting = (d: Data) => d.draft != null && JSON.stringify(d.draft) !== JSON.stringify(d.published);
const mk = (d: Data): Sec => ({ data: d, form: startOf(d), saved: JSON.stringify(startOf(d)), hasDraft: waiting(d), problems: [] });
const problemsOf = (e: ApiError) => (e.details?.length ? e.details.map((x) => (x.path ? `${x.path}: ${x.message}` : x.message)) : [e.message]);

export function PageEditor({ slug, name, previewPath, initial }: { slug: string; name: string; previewPath: string; initial: Data[] }) {
  const api = useApi();
  const { csrf, permissions } = useAdmin();
  const can = (p: string) => permissions.includes(p);
  const [secs, setSecs] = useState<Record<string, Sec>>(() => Object.fromEntries(initial.map((d) => [d.key, mk(d)])));
  const keys = initial.map((d) => d.key);
  const [open, setOpen] = useState<string[]>(keys.slice(0, 1));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [phone, setPhone] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const previewForm = useRef<HTMLFormElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const focusKey = useRef<string | null>(null);
  const canPreview = can("content.read");

  // Desktop preview: show the page at a real 1280px desktop width, scaled down to fit the box, so it looks like the live site.
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 560 });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: window.innerWidth <= 1100 ? 520 : Math.max(420, window.innerHeight - 210) });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [showPreview, canPreview]);
  const DESKTOP_W = 1280;
  // On a small screen the box is narrower than a phone, so show the page at the box width instead of a tiny desktop.
  const flat = phone || size.w < 700;
  const scale = flat ? 1 : Math.min(1, size.w / DESKTOP_W);
  const frameStyle = flat
    ? { width: "100%", height: size.h }
    : { width: DESKTOP_W, height: size.h / scale, transform: `scale(${scale})`, transformOrigin: "0 0", maxWidth: "none" };

  const isDirty = (s: Sec) => JSON.stringify(s.form) !== s.saved;
  const dirtyKeys = keys.filter((k) => isDirty(secs[k]));
  const draftKeys = keys.filter((k) => secs[k].hasDraft);
  const anyDirty = dirtyKeys.length > 0;

  // The preview is the real public page in draft mode. It shows saved drafts, so it reloads after a save.
  const reloadPreview = useCallback(() => previewForm.current?.requestSubmit(), []);
  useEffect(() => {
    if (canPreview) reloadPreview();
  }, [canPreview, reloadPreview]);
  // A hidden preview (390px) may not have drawn yet. Load it again when it is shown.
  useEffect(() => {
    if (showPreview && canPreview) reloadPreview();
  }, [showPreview, canPreview, reloadPreview]);

  /** Scroll the preview to a section, when the site has an anchor for it. The preview is on our own site, so we may reach into it. */
  const scrollPreview = useCallback((key: string | null) => {
    focusKey.current = key;
    const id = key ? SECTION_ANCHOR[key] : undefined;
    if (!id) return;
    try {
      frame.current?.contentDocument?.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      /* keep the page view */
    }
  }, []);

  useEffect(() => {
    if (!anyDirty) return;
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
  }, [anyDirty]);

  const patch = (key: string, p: Partial<Sec>) => setSecs((s) => ({ ...s, [key]: { ...s[key], ...p } }));

  /** Saves every changed section through the same per-section call as the single editor. Returns the keys that failed. */
  async function saveChanged(): Promise<{ failed: string[]; saved: string[] }> {
    const failed: string[] = [];
    const saved: string[] = [];
    for (const k of dirtyKeys) {
      const content = secs[k].form;
      const r = await api<Data>(`/api/admin/content/${encodeURIComponent(k)}`, "PUT", { content });
      if (!r.ok) {
        failed.push(k);
        patch(k, { problems: problemsOf(r.error) });
        continue;
      }
      saved.push(k);
      setSecs((s) => ({ ...s, [k]: { ...s[k], data: r.data, saved: JSON.stringify(content), hasDraft: waiting(r.data), problems: [] } }));
    }
    if (failed.length) setOpen((o) => [...new Set([...o, ...failed])]);
    return { failed, saved };
  }

  async function saveDraft() {
    setBusy(true);
    setMsg(null);
    const { failed, saved } = await saveChanged();
    setBusy(false);
    if (saved.length) reloadPreview();
    if (failed.length) {
      const names = failed.map((k) => secs[k].data.label).join(", ");
      setMsg({ kind: "err", text: `Not saved: ${names}. Open the cards marked with a problem, fix the fields and try again.${saved.length ? ` ${saved.length} other ${saved.length === 1 ? "section was" : "sections were"} saved.` : ""}` });
    } else setMsg({ kind: "ok", text: saved.length === 1 ? "Draft saved for 1 section. Visitors still see the old text." : `Draft saved for ${saved.length} sections. Visitors still see the old text.` });
  }

  async function publishPage() {
    const n = new Set([...draftKeys, ...dirtyKeys]).size;
    if (!confirm(`Publish this page now? ${n} ${n === 1 ? "section" : "sections"} will go live for visitors.`)) return;
    setBusy(true);
    setMsg(null);
    const { failed, saved } = await saveChanged();
    if (failed.length) {
      setBusy(false);
      if (saved.length) reloadPreview();
      setMsg({ kind: "err", text: `Nothing was published. These sections were not saved: ${failed.map((k) => secs[k].data.label).join(", ")}. Fix them and try again.` });
      return;
    }
    const targets = [...new Set([...draftKeys, ...saved])];
    const bad: string[] = [];
    for (const k of targets) {
      const base = `/api/admin/content/${encodeURIComponent(k)}`;
      const r = await api(base + "/publish", "POST", {});
      if (!r.ok) {
        bad.push(k);
        patch(k, { problems: problemsOf(r.error) });
        continue;
      }
      const fresh = await api<Data>(base);
      if (fresh.ok) setSecs((s) => ({ ...s, [k]: { ...s[k], data: fresh.data, hasDraft: waiting(fresh.data), problems: [] } }));
      else patch(k, { hasDraft: false, problems: [] });
    }
    setBusy(false);
    reloadPreview();
    if (bad.length) {
      setOpen((o) => [...new Set([...o, ...bad])]);
      setMsg({ kind: "err", text: `Saved, but not published: ${bad.map((k) => secs[k].data.label).join(", ")}. The rest is live.` });
    } else setMsg({ kind: "ok", text: `Published ${targets.length} ${targets.length === 1 ? "section" : "sections"}. Visitors see them now.` });
  }

  const jump = (k: string) => {
    setOpen((o) => (o.includes(k) ? o : [...o, k]));
    scrollPreview(k);
    setTimeout(() => document.getElementById(`sec-${k}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const status = anyDirty
    ? { badge: "outline" as const, name: "Not saved", text: `${dirtyKeys.length} ${dirtyKeys.length === 1 ? "section" : "sections"} changed.` }
    : draftKeys.length
      ? { badge: "outline" as const, name: "Draft", text: `${draftKeys.length} ${draftKeys.length === 1 ? "draft is" : "drafts are"} waiting to go live.` }
      : { badge: "default" as const, name: "No changes", text: "Nothing waiting. Visitors see this page as it is." };

  return (
    <>
      <div className="adm-editor">
        <div className="adm-editor-form">
          <PageHeader
            title={`${name} page`}
            description="Change every section of this page on one screen. Save draft keeps your work. Publish page makes it live."
            actions={
              <Button type="button" variant="outline" className="adm-only-narrow" onClick={() => {
                  if (!showPreview) setTimeout(() => document.getElementById("adm-page-preview-box")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
                  setShowPreview((v) => !v);
                }}>
                {showPreview ? <EyeOffIcon data-icon="inline-start" /> : <EyeIcon data-icon="inline-start" />}
                {showPreview ? "Hide preview" : "Show preview"}
              </Button>
            }
          />
          {msg && (
            <Alert variant={msg.kind === "err" ? "destructive" : "success"} className="mb-4" role={msg.kind === "err" ? "alert" : "status"}>
              {msg.kind === "err" && <TriangleAlertIcon />}
              <AlertDescription className={msg.kind === "err" ? undefined : "text-accent-foreground"}>{msg.text}</AlertDescription>
            </Alert>
          )}

          <div className="mb-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" variant="outline" size="lg" onClick={() => setOpen(keys)}>
                <ChevronsUpDownIcon data-icon="inline-start" />
                Expand all
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={() => setOpen([])}>
                <ChevronsDownUpIcon data-icon="inline-start" />
                Collapse all
              </Button>
            </div>
            <nav aria-label="Jump to a section" className="flex flex-wrap gap-1.5">
              {keys.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => jump(k)}
                  className="min-h-9 cursor-pointer rounded-full border bg-background px-3 text-xs text-foreground hover:bg-muted"
                >
                  {secs[k].data.label}
                  {isDirty(secs[k]) ? " *" : ""}
                </button>
              ))}
            </nav>
          </div>

          <Card className="gap-0 py-0">
            <Accordion
              multiple
              value={open}
              onValueChange={(v: unknown[]) => {
                const next = v as string[];
                const added = next.find((k) => !open.includes(k));
                setOpen(next);
                if (added) scrollPreview(added);
              }}
              className="px-4"
            >
              {keys.map((k) => {
                const s = secs[k];
                const dirty = isDirty(s);
                return (
                  <AccordionItem key={k} value={k} id={`sec-${k}`} className="scroll-mt-20">
                    <AccordionTrigger className="items-center gap-2 py-3.5 text-base hover:no-underline">
                      <span className="min-w-0 flex-1">{s.data.label}</span>
                      {s.problems.length > 0 && <Badge variant="destructive">Problem</Badge>}
                      {dirty ? <Badge variant="outline">Not saved</Badge> : s.hasDraft ? <Badge variant="secondary">Draft</Badge> : null}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      {s.problems.length > 0 && (
                        <Alert variant="destructive" className="mb-4" role="alert">
                          <TriangleAlertIcon />
                          <AlertDescription>
                            <span className="block font-medium">{s.data.label} was not saved or published:</span>
                            <ul className="m-0 mt-1 list-disc pl-5">
                              {s.problems.map((p, i) => (
                                <li key={i}>{p}</li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}
                      <p className="m-0 mb-4 text-sm">
                        <Link href={`/admin/content/${encodeURIComponent(k)}`} className="text-muted-foreground underline">
                          Open this section alone
                        </Link>
                      </p>
                      <div className="flex flex-col gap-6">
                        {groupFields(s.data.fields).map((g) => (
                          <div key={g.title} className="flex flex-col gap-3">
                            <h3 className="m-0 text-sm font-semibold">{g.title}</h3>
                            {GROUP_HELP[g.title] && <p className="m-0 text-sm text-muted-foreground">{GROUP_HELP[g.title]}</p>}
                            <FieldGroup>
                              {g.fields.map((f) => (
                                <FieldInput key={f.name} id={`f-${k}-${f.name}`} f={f} value={s.form[f.name]} onChange={(v) => setSecs((all) => ({ ...all, [k]: { ...all[k], form: { ...all[k].form, [f.name]: v } } }))} />
                              ))}
                            </FieldGroup>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </Card>
        </div>

        <div id="adm-page-preview-box" className={`adm-preview adm-collapsible scroll-mt-16${showPreview ? " open" : ""}`}>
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
              <span className="text-xs text-muted-foreground">The real page. Shows your saved drafts. Save draft to update it.</span>
            </div>
            {canPreview ? (
              <div className={`adm-preview-frame${phone ? " phone" : ""}`}>
                <div className="bg-muted px-3.5 py-2 text-xs text-muted-foreground">Your site: {previewPath}</div>
                <div ref={box} style={{ height: size.h, overflow: "hidden" }}>
                  <iframe ref={frame} style={frameStyle} name="adm-page-preview" title={`Preview of the ${name} page`} onLoad={() => setTimeout(() => scrollPreview(focusKey.current), 400)} />
                </div>
              </div>
            ) : (
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>Preview is not available for your role.</EmptyTitle>
                  <EmptyDescription>Ask a super admin if you need to see drafts.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
            <form ref={previewForm} method="post" action="/api/preview" target="adm-page-preview" hidden data-slug={slug}>
              <input type="hidden" name="action" value="enter" />
              <input type="hidden" name="path" value={previewPath} />
              <input type="hidden" name="_csrf" value={csrf} />
            </form>
          </div>
        </div>
      </div>

      <div className="adm-publishbar flex flex-wrap items-center justify-between gap-3 border-t bg-background px-4 py-3 shadow-[0_-4px_16px_rgb(15_23_42/0.05)] md:px-6">
        <div className="flex min-w-0 items-center gap-2" role="status">
          <Badge variant={status.badge}>{status.name}</Badge>
          <span className="min-w-0 text-sm text-foreground">{status.text}</span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {can("content.edit") && (
            <Button type="button" variant="outline" size="lg" disabled={busy || !anyDirty} onClick={saveDraft}>
              <SaveIcon data-icon="inline-start" />
              Save draft{anyDirty ? ` (${dirtyKeys.length})` : ""}
            </Button>
          )}
          {can("content.publish") && (
            <Button type="button" size="lg" disabled={busy || (!anyDirty && draftKeys.length === 0)} onClick={publishPage}>
              <SendIcon data-icon="inline-start" />
              Publish page
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
