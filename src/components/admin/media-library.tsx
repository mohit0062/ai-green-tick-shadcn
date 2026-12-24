"use client";

import { useMemo, useRef, useState } from "react";
import { ImageIcon, SearchIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { errText, useAdmin, useApi, useMessage } from "./client";
import { formatBytes, uploadFile, type MediaItem } from "./media-client";
import { PageHeader } from "./page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import "./media.css";

export type LibraryItem = MediaItem & { usedBy: string[] };

export function MediaLibrary({ items: first, canUpload, canDelete }: { items: LibraryItem[]; canUpload: boolean; canDelete: boolean }) {
  const { csrf } = useAdmin();
  const api = useApi();
  const m = useMessage();
  const [items, setItems] = useState(first);
  const [alts, setAlts] = useState<Record<string, string>>(() => Object.fromEntries(first.map((i) => [i.id, i.alt])));
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((i) => `${i.originalName} ${i.id} ${alts[i.id] ?? ""}`.toLowerCase().includes(t)) : items;
  }, [items, q, alts]);

  async function onFile(f: File | undefined) {
    if (!f) return;
    setBusy(true);
    const r = await uploadFile(csrf, f);
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
    if (!r.ok) return m.err(`Not uploaded. ${errText(r)} Use a PNG, JPEG, WebP or GIF under 5 MB.`);
    setItems((x) => [{ ...r.data, usedBy: [] }, ...x]);
    setAlts((a) => ({ ...a, [r.data.id]: r.data.alt }));
    m.ok("Picture uploaded. Add a picture description below, so people who cannot see it know what it shows.");
  }

  async function saveAlt(id: string) {
    const r = await api(`/api/admin/media/${id}`, "PATCH", { alt: alts[id] ?? "" });
    if (r.ok) m.ok("Picture description saved.");
    else m.err(`Not saved. ${errText(r)}`);
  }

  async function remove(i: LibraryItem) {
    if (!window.confirm("Delete this picture for good? This cannot be undone.")) return;
    const r = await api(`/api/admin/media/${i.id}`, "DELETE");
    if (r.ok) {
      setItems((x) => x.filter((y) => y.id !== i.id));
      m.ok("Picture deleted.");
    } else m.err(`Not deleted. ${errText(r)}`);
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Pictures"
        description="Upload a picture once, then pick it in any page section."
        actions={
          canUpload ? (
            <>
              <input id="mda-file" className="sr-only" ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={busy} onChange={(e) => onFile(e.target.files?.[0])} />
              <Button type="button" size="lg" disabled={busy} onClick={() => fileRef.current?.click()}>
                <UploadIcon data-icon="inline-start" />
                {busy ? "Uploading..." : "Upload a picture"}
              </Button>
            </>
          ) : undefined
        }
      />
      {m.el}
      {items.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ImageIcon />
            </EmptyMedia>
            <EmptyTitle>No pictures yet.</EmptyTitle>
            <EmptyDescription>{canUpload ? "PNG, JPEG, WebP or GIF, up to 5 MB." : "Ask someone who can upload to add the first one."}</EmptyDescription>
          </EmptyHeader>
          {canUpload && (
            <EmptyContent>
              <Button type="button" onClick={() => fileRef.current?.click()}>
                <UploadIcon data-icon="inline-start" />
                Upload a picture
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : (
        <>
          <div role="search" className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-0 flex-1 basis-60 sm:max-w-sm">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="mda-search" className="sr-only">
                Search pictures
              </label>
              <Input id="mda-search" type="search" className="h-9 pl-8" placeholder="Search by name or description" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <span className="text-sm text-muted-foreground">
              {shown.length} of {items.length}
            </span>
          </div>
          {shown.length === 0 && (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No picture matches.</EmptyTitle>
                <EmptyDescription>Try another word.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {shown.map((i) => (
              <Card key={i.id} size="sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.url} alt={alts[i.id] ?? ""} loading="lazy" className="h-44 w-full bg-muted object-contain" />
                <CardHeader>
                  <CardTitle className="wrap-anywhere">{i.originalName || i.id}</CardTitle>
                  <CardDescription>
                    {i.width}×{i.height} · {formatBytes(i.bytes)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {i.usedBy.length > 0 ? (
                    <Badge className="h-auto w-fit whitespace-normal">Used on: {i.usedBy.join(", ")}</Badge>
                  ) : (
                    <Badge variant="secondary" className="w-fit">
                      Not used yet
                    </Badge>
                  )}
                  <Field>
                    <FieldLabel htmlFor={`alt-${i.id}`}>Picture description</FieldLabel>
                    <Input id={`alt-${i.id}`} type="text" className="h-9" maxLength={200} value={alts[i.id] ?? ""} disabled={!canUpload} onChange={(e) => setAlts((a) => ({ ...a, [i.id]: e.target.value }))} />
                  </Field>
                </CardContent>
                {(canUpload || canDelete) && (
                  <CardFooter className="flex-wrap gap-2">
                    {canUpload && (
                      <Button type="button" variant="outline" onClick={() => saveAlt(i.id)}>
                        Save description
                      </Button>
                    )}
                    {canDelete && (
                      <Button type="button" variant="destructive" disabled={i.usedBy.length > 0} title={i.usedBy.length ? "In use, so it cannot be deleted" : undefined} onClick={() => remove(i)}>
                        <Trash2Icon data-icon="inline-start" />
                        Delete
                      </Button>
                    )}
                  </CardFooter>
                )}
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
