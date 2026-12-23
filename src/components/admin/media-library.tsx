"use client";

import { useMemo, useRef, useState } from "react";
import { errText, useAdmin, useApi, useMessage } from "./client";
import { formatBytes, uploadFile, type MediaItem } from "./media-client";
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
    <>
      <div className="adm-head">
        <div>
          <h1>Pictures</h1>
          <p>Upload a picture once, then pick it in any page section.</p>
        </div>
        {canUpload && (
          <div>
            <input id="mda-file" className="adm-sr" ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={busy} onChange={(e) => onFile(e.target.files?.[0])} />
            <button type="button" disabled={busy} onClick={() => fileRef.current?.click()}>
              {busy ? "Uploading..." : "Upload a picture"}
            </button>
          </div>
        )}
      </div>
      {m.el}
      {items.length === 0 ? (
        <div className="adm-empty">
          <strong>No pictures yet.</strong>
          <p>{canUpload ? "PNG, JPEG, WebP or GIF, up to 5 MB." : "Ask someone who can upload to add the first one."}</p>
          {canUpload && (
            <div className="adm-row">
              <button type="button" onClick={() => fileRef.current?.click()}>
                Upload a picture
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="adm-search" role="search">
            <label htmlFor="mda-search" className="adm-sr">
              Search pictures
            </label>
            <input id="mda-search" type="search" placeholder="Search by name or description" value={q} onChange={(e) => setQ(e.target.value)} />
            <small>
              {shown.length} of {items.length}
            </small>
          </div>
          {shown.length === 0 && (
            <div className="adm-empty">
              <strong>No picture matches.</strong>
              <p>Try another word.</p>
            </div>
          )}
          <div className="mda-grid">
            {shown.map((i) => (
              <div key={i.id} className="mda-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.url} alt={alts[i.id] ?? ""} loading="lazy" />
                <strong style={{ color: "var(--adm-ink)", fontSize: 14, overflowWrap: "anywhere" }}>{i.originalName || i.id}</strong>
                <small>
                  {i.width}×{i.height} · {formatBytes(i.bytes)}
                </small>
                {i.usedBy.length > 0 ? <span className="adm-badge">In use: {i.usedBy.join(", ")}</span> : <small>Not used anywhere yet.</small>}
                <label htmlFor={`alt-${i.id}`}>Picture description</label>
                <input id={`alt-${i.id}`} type="text" maxLength={200} value={alts[i.id] ?? ""} disabled={!canUpload} onChange={(e) => setAlts((a) => ({ ...a, [i.id]: e.target.value }))} />
                <div className="mda-actions">
                  {canUpload && (
                    <button type="button" className="sec" onClick={() => saveAlt(i.id)}>
                      Save description
                    </button>
                  )}
                  {canDelete && (
                    <button type="button" className="danger" disabled={i.usedBy.length > 0} title={i.usedBy.length ? "In use, so it cannot be deleted" : undefined} onClick={() => remove(i)}>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
