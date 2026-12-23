"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "./client";
import { ImageField } from "./image-field";
import type { SeoPage } from "@/lib/cms/seo-pages";
import type { SeoOverride } from "@/lib/cms/site-content";

type Overrides = Record<string, SeoOverride>;

function Row({ page, initial, onSaved }: { page: SeoPage; initial: SeoOverride | null; onSaved: (path: string, o: SeoOverride | null) => void }) {
  const api = useApi();
  const m = useMessage();
  const [open, setOpen] = useState(false);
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
    <div className="adm-card">
      <h2 style={{ marginTop: 0 }}>
        {page.label} <small>({page.path})</small> {initial ? <span className="adm-badge">customised</span> : <span className="adm-badge gray">built-in</span>}
      </h2>
      <p>
        <small>
          Built-in title: {page.title}
          <br />
          Built-in description: {page.description}
        </small>
      </p>
      <button type="button" className="sec" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Edit"}
      </button>
      {open && (
        <div>
          {m.el}
          <label htmlFor={`${id}-t`}>Title (max 120)</label>
          <input id={`${id}-t`} value={f.title} placeholder={page.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          <label htmlFor={`${id}-d`}>Description (max 320)</label>
          <textarea id={`${id}-d`} value={f.description} placeholder={page.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
          <label htmlFor={`${id}-c`}>Canonical URL</label>
          <input id={`${id}-c`} value={f.canonical} placeholder="https://... or /path. Empty = none." onChange={(e) => setF({ ...f, canonical: e.target.value })} />
          <ImageField id={`${id}-o`} label="Share image (Open Graph)" value={f.ogImage} onChange={(v) => setF({ ...f, ogImage: v })} help="1200x630 works best. Empty = none." />
          <p>
            <small>An empty field keeps the built-in value. Saving all four empty removes the override.</small>
          </p>
          <div className="adm-row">
            <button disabled={busy} onClick={() => save(f)}>
              Save
            </button>
            <button
              type="button"
              className="sec"
              disabled={busy || !initial}
              onClick={() => {
                const empty = { title: "", description: "", canonical: "", ogImage: "" };
                setF(empty);
                save(empty);
              }}
            >
              Reset to built-in
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteSeoEditor({ pages, overrides }: { pages: SeoPage[]; overrides: Overrides }) {
  const [ov, setOv] = useState(overrides);
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Search appearance</h1>
          <p>How each page looks in Google results and when it is shared: title, description and picture.</p>
        </div>
      </div>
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
    </>
  );
}
