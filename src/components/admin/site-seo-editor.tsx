"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "./client";
import { ImageField } from "./image-field";
import { PageHeader } from "./page-header";
import type { SeoPage } from "@/lib/cms/seo-pages";
import type { SeoOverride } from "@/lib/cms/site-content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Overrides = Record<string, SeoOverride>;

function Row({ page, initial, onSaved }: { page: SeoPage; initial: SeoOverride | null; onSaved: (path: string, o: SeoOverride | null) => void }) {
  const api = useApi();
  const m = useMessage();
  const [f, setF] = useState({ title: initial?.title ?? "", description: initial?.description ?? "", canonical: initial?.canonical ?? "", ogImage: initial?.ogImage ?? "" });
  const [busy, setBusy] = useState(false);
  const id = `seo-${page.key}`;

  async function save(body: typeof f) {
    setBusy(true);
    const r = await api<{ override: SeoOverride | null }>(`/api/admin/seo/${page.key}`, "PUT", body);
    setBusy(false);
    if (r.ok) {
      m.ok("Saved. The page shows it now.");
      onSaved(page.path, r.data.override);
    } else m.err(errText(r));
  }

  return (
    <AccordionItem value={page.key}>
      <AccordionTrigger className="min-h-11 py-2 text-sm hover:no-underline">
        <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-foreground">{page.label}</span>
          <span className="text-xs font-normal text-muted-foreground">{page.path}</span>
          {initial ? <Badge>Changed by you</Badge> : <Badge variant="secondary">Built-in</Badge>}
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-4">
        <FieldGroup className="gap-4">
          {m.el}
          <div className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
            <p className="m-0">
              <span className="font-medium text-foreground">Built-in title:</span> {page.title}
            </p>
            <p className="m-0 mt-1">
              <span className="font-medium text-foreground">Built-in description:</span> {page.description}
            </p>
          </div>
          <Field>
            <FieldLabel htmlFor={`${id}-t`}>Title</FieldLabel>
            <Input id={`${id}-t`} className="h-9" value={f.title} placeholder={page.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
            <FieldDescription>The big blue line in Google. Up to 120 letters.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-d`}>Description</FieldLabel>
            <Textarea id={`${id}-d`} value={f.description} placeholder={page.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
            <FieldDescription>The short text under the title. Up to 320 letters.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-c`}>Main web address (canonical)</FieldLabel>
            <Input id={`${id}-c`} className="h-9" value={f.canonical} placeholder="https://... or /path" onChange={(e) => setF({ ...f, canonical: e.target.value })} />
            <FieldDescription>Only change this if you know why. Empty means none.</FieldDescription>
          </Field>
          <ImageField id={`${id}-o`} label="Share picture" value={f.ogImage} onChange={(v) => setF({ ...f, ogImage: v })} help="Shown when the page is shared. 1200x630 works best. Empty means none." />
          <p className="m-0 text-sm text-muted-foreground">An empty field keeps the built-in value. If you save all four empty, your change is removed.</p>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" disabled={busy} onClick={() => save(f)}>
              Save
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy || !initial}
              onClick={() => {
                const empty = { title: "", description: "", canonical: "", ogImage: "" };
                setF(empty);
                save(empty);
              }}
            >
              Reset to built-in
            </Button>
          </div>
        </FieldGroup>
      </AccordionContent>
    </AccordionItem>
  );
}

export function SiteSeoEditor({ pages, overrides }: { pages: SeoPage[]; overrides: Overrides }) {
  const [ov, setOv] = useState(overrides);
  return (
    <div className="flex flex-col gap-6 [&>div:first-child]:mb-0">
      <PageHeader title="Search appearance" description="How each page looks in Google results and when it is shared: title, description and picture." />
      <Card>
        <CardHeader>
          <CardTitle>Your pages</CardTitle>
          <CardDescription>{pages.length} pages. Tap a page to change how it shows in search.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion className="rounded-lg border px-3">
            {pages.map((p) => (
              <Row
                key={p.key}
                page={p}
                initial={ov[p.path] ?? null}
                onSaved={(path, o) => {
                  const next = { ...ov };
                  if (o) next[path] = o;
                  else delete next[path];
                  setOv(next);
                }}
              />
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
