"use client";

import { useRef, useState } from "react";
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
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(f: File | undefined) {
    if (!f) return;
    setBusy(true);
    const r = await uploadFile(csrf, f);
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
    if (!r.ok) return m.err(errText(r));
    setItems((x) => [{ ...r.data, usedBy: [] }, ...x]);
    setAlts((a) => ({ ...a, [r.data.id]: r.data.alt }));
    m.ok("Image uploaded. Add alt text so screen readers can describe it.");
  }

  async function saveAlt(id: string) {
    const r = await api(`/api/admin/media/${id}`, "PATCH", { alt: alts[id] ?? "" });
    if (r.ok) m.ok("Alt text saved.");
    else m.err(errText(r));
  }

  async function remove(i: LibraryItem) {
    if (!window.confirm("Delete this image? This cannot be undone.")) return;
    const r = await api(`/api/admin/media/${i.id}`, "DELETE");
    if (r.ok) {
      setItems((x) => x.filter((y) => y.id !== i.id));
      m.ok("Image deleted.");
    } else m.err(errText(r));
  }

  return (
    <>
      {m.el}
      {canUpload && (
        <div className="adm-card">
          <label htmlFor="mda-file">Upload an image (PNG, JPEG, WebP or GIF, up to 5 MB, up to 8000 px a side)</label>
          <input id="mda-file" ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={busy} onChange={(e) => onFile(e.target.files?.[0])} />
          {busy && <p>Uploading...</p>}
        </div>
      )}
      {items.length === 0 ? (
        <div className="adm-card">
          <p>No uploaded images yet.</p>
        </div>
      ) : (
        <div className="mda-grid">
          {items.map((i) => (
            <div key={i.id} className="mda-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.url} alt={alts[i.id] ?? ""} loading="lazy" />
              <small>
                {i.originalName || i.id} · {i.width}×{i.height} · {formatBytes(i.bytes)}
              </small>
              <small>
                <code>{i.url}</code>
              </small>
              {i.usedBy.length > 0 && <small>Used by: {i.usedBy.join(", ")}</small>}
              <label htmlFor={`alt-${i.id}`}>Alt text</label>
              <input id={`alt-${i.id}`} type="text" maxLength={200} value={alts[i.id] ?? ""} disabled={!canUpload} onChange={(e) => setAlts((a) => ({ ...a, [i.id]: e.target.value }))} />
              <div className="mda-actions">
                {canUpload && (
                  <button type="button" onClick={() => saveAlt(i.id)}>
                    Save alt
                  </button>
                )}
                {canDelete && (
                  <button type="button" className="danger" disabled={i.usedBy.length > 0} title={i.usedBy.length ? "In use" : undefined} onClick={() => remove(i)}>
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
