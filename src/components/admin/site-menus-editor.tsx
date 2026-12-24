"use client";

import { useState } from "react";
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { errText, useApi, useMessage } from "./client";
import { PageHeader } from "./page-header";
import type { MenuDoc, MenuItem } from "@/lib/cms/site-content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Loaded = { name: string; menu: MenuDoc; defaults: MenuDoc; custom: boolean };

function move<T>(a: T[], from: number, to: number) {
  const b = [...a];
  const [x] = b.splice(from, 1);
  b.splice(to, 0, x);
  return b;
}

function MenuEditor({ initial, canEdit }: { initial: Loaded; canEdit: boolean }) {
  const api = useApi();
  const m = useMessage();
  const [data, setData] = useState(initial);
  const [items, setItems] = useState<MenuItem[]>(initial.menu.items);
  const [busy, setBusy] = useState(false);
  const base = `/api/admin/menus/${data.name}`;
  const isFooter = data.name === "footer";
  const dirty = JSON.stringify(items) !== JSON.stringify(data.menu.items);

  const setItem = (i: number, patch: Partial<MenuItem>) => setItems(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  async function save() {
    setBusy(true);
    const r = await api<Loaded>(base, "PUT", { items });
    setBusy(false);
    if (r.ok) {
      setData(r.data);
      m.ok("Saved. The site shows it now.");
    } else m.err(errText(r));
  }

  async function reset() {
    if (!confirm("Go back to the built-in menu? Your saved menu is removed (it stays in the change history).")) return;
    setBusy(true);
    const r = await api<Loaded>(base, "DELETE");
    setBusy(false);
    if (r.ok) {
      setData(r.data);
      setItems(r.data.menu.items);
      m.ok("Back to the built-in menu.");
    } else m.err(errText(r));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isFooter ? "Footer menu" : "Top bar menu"}</CardTitle>
        <CardDescription>
          {isFooter ? "The link columns at the bottom of every page." : "The links at the top of every page."} {items.length} {items.length === 1 ? "item" : "items"}. Tap one to change it.
        </CardDescription>
        <CardAction>{data.custom ? <Badge>Changed by you</Badge> : <Badge variant="secondary">Built-in</Badge>}</CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {m.el}
        <Accordion className="rounded-lg border px-3">
          {items.map((it, i) => {
            const idp = `${data.name}-${i}`;
            const kids = it.children ?? [];
            return (
              <AccordionItem key={i} value={String(i)}>
                <AccordionTrigger className="min-h-11 py-2 text-sm hover:no-underline">
                  <span className="min-w-0 truncate">{it.label || "New item"}</span>
                  {kids.length > 0 && <span className="ml-2 text-xs font-normal text-muted-foreground">{kids.length} sub-links</span>}
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <FieldGroup className="gap-4">
                    <Field>
                      <FieldLabel htmlFor={`${idp}-l`}>{isFooter ? "Column or link title" : "Menu title"}</FieldLabel>
                      <Input id={`${idp}-l`} className="h-9" value={it.label} disabled={!canEdit} onChange={(e) => setItem(i, { label: e.target.value })} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor={`${idp}-h`}>Link</FieldLabel>
                      <Input id={`${idp}-h`} className="h-9" value={it.href} disabled={!canEdit} onChange={(e) => setItem(i, { href: e.target.value })} />
                      <FieldDescription>If this item has sub-links, this link is not used: type # here. Otherwise start with https://, or write a page such as /pricing.</FieldDescription>
                    </Field>
                    {kids.map((c, k) => (
                      <Card size="sm" key={k} className="bg-muted/40 ring-1">
                        <CardHeader>
                          <CardTitle>Sub-link {k + 1}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                          <Field>
                            <FieldLabel htmlFor={`${idp}-${k}-l`}>Sub-link title</FieldLabel>
                            <Input
                              id={`${idp}-${k}-l`}
                              className="h-9"
                              value={c.label}
                              disabled={!canEdit}
                              onChange={(e) => setItem(i, { children: kids.map((x, j) => (j === k ? { ...x, label: e.target.value } : x)) })}
                            />
                          </Field>
                          <Field>
                            <FieldLabel htmlFor={`${idp}-${k}-h`}>Sub-link address</FieldLabel>
                            <Input
                              id={`${idp}-${k}-h`}
                              className="h-9"
                              value={c.href}
                              disabled={!canEdit}
                              onChange={(e) => setItem(i, { children: kids.map((x, j) => (j === k ? { ...x, href: e.target.value } : x)) })}
                            />
                          </Field>
                        </CardContent>
                        {canEdit && (
                          <CardFooter className="flex-wrap gap-2 bg-transparent">
                            <Button type="button" variant="outline" disabled={k === 0} onClick={() => setItem(i, { children: move(kids, k, k - 1) })}>
                              <ArrowUpIcon data-icon="inline-start" />
                              Up
                            </Button>
                            <Button type="button" variant="outline" disabled={k === kids.length - 1} onClick={() => setItem(i, { children: move(kids, k, k + 1) })}>
                              <ArrowDownIcon data-icon="inline-start" />
                              Down
                            </Button>
                            <Button type="button" variant="destructive" onClick={() => setItem(i, { children: kids.filter((_, j) => j !== k) })}>
                              <Trash2Icon data-icon="inline-start" />
                              Remove sub-link
                            </Button>
                          </CardFooter>
                        )}
                      </Card>
                    ))}
                    {canEdit && (
                      <div className="flex flex-wrap items-center gap-2">
                        <Button type="button" variant="outline" disabled={kids.length >= 20} onClick={() => setItem(i, { children: [...kids, { label: "", href: "/" }] })}>
                          <PlusIcon data-icon="inline-start" />
                          Add sub-link
                        </Button>
                        <Button type="button" variant="outline" disabled={i === 0} onClick={() => setItems(move(items, i, i - 1))}>
                          <ArrowUpIcon data-icon="inline-start" />
                          Move up
                        </Button>
                        <Button type="button" variant="outline" disabled={i === items.length - 1} onClick={() => setItems(move(items, i, i + 1))}>
                          <ArrowDownIcon data-icon="inline-start" />
                          Move down
                        </Button>
                        <Button type="button" variant="destructive" onClick={() => setItems(items.filter((_, j) => j !== i))}>
                          <Trash2Icon data-icon="inline-start" />
                          Remove item
                        </Button>
                      </div>
                    )}
                  </FieldGroup>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
      {canEdit && (
        <CardFooter className="flex-wrap gap-2">
          <Button type="button" variant="outline" disabled={items.length >= 30} onClick={() => setItems([...items, { label: "", href: "/" }])}>
            <PlusIcon data-icon="inline-start" />
            Add item
          </Button>
          <Button type="button" disabled={busy || !dirty} onClick={save}>
            Save menu
          </Button>
          <Button type="button" variant="outline" disabled={busy || !data.custom} onClick={reset}>
            Reset to built-in
          </Button>
          {dirty && <span className="text-sm text-muted-foreground">You have changes that are not saved.</span>}
        </CardFooter>
      )}
    </Card>
  );
}

export function SiteMenusEditor({ header, footer, canEdit }: { header: Loaded; footer: Loaded; canEdit: boolean }) {
  return (
    <div className="flex flex-col gap-6 [&>div:first-child]:mb-0">
      <PageHeader title="Menus" description="The links in the top bar and the footer. Changes go live when you save. Icons, descriptions and the banner of a dropdown stay as they are." />
      <MenuEditor initial={header} canEdit={canEdit} />
      <MenuEditor initial={footer} canEdit={canEdit} />
    </div>
  );
}
