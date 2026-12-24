"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { errText, useAdmin, useApi, useMessage } from "./client";
import { uploadFile, type MediaItem } from "./media-client";
import "./media.css";

type SiteImage = { path: string; width: number; height: number };

const SHOW_MAX = 120;

/** Dialog to choose an image. Picks return a plain path string: /media/<id>.<ext> or /assets/... */
export function MediaPicker({ onPick, onClose }: { onPick: (path: string) => void; onClose: () => void }) {
  const { csrf, permissions } = useAdmin();
  const api = useApi();
  const m = useMessage();
  const [tab, setTab] = useState<"uploaded" | "site">("uploaded");
  const [uploaded, setUploaded] = useState<MediaItem[] | null>(null);
  const [site, setSite] = useState<SiteImage[] | null>(null);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const canUpload = permissions.includes("media.upload");

  useEffect(() => {
    let live = true;
    api<MediaItem[]>("/api/admin/media").then((r) => {
      if (!live) return;
      if (r.ok) setUploaded(r.data);
      else {
        setUploaded([]);
        m.err(errText(r));
      }
    });
    api<SiteImage[]>("/api/admin/media/site-images").then((r) => live && r.ok && setSite(r.data));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  async function onFile(f: File | undefined) {
    if (!f) return;
    setBusy(true);
    const r = await uploadFile(csrf, f);
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
    if (r.ok) onPick(r.data.url);
    else m.err(errText(r));
  }

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    const all = (site ?? []).filter((x) => !s || x.path.toLowerCase().includes(s));
    return { list: all.slice(0, SHOW_MAX), total: all.length };
  }, [site, q]);

  return (
    <div className="mda-overlay" onClick={onClose}>
      <div className="mda-dialog adm" role="dialog" aria-modal="true" aria-label="Choose a picture" onClick={(e) => e.stopPropagation()}>
        <div className="mda-head">
          <h2 style={{ margin: 0 }}>Choose a picture</h2>
          <button type="button" className="sec" onClick={onClose}>
            Close
          </button>
        </div>
        {m.el}
        <div className="mda-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === "uploaded"} onClick={() => setTab("uploaded")}>
            My uploads
          </button>
          <button type="button" role="tab" aria-selected={tab === "site"} onClick={() => setTab("site")}>
            Pictures already on the site
          </button>
        </div>
        {tab === "uploaded" && (
          <>
            {canUpload && (
              <div className="mda-field-row">
                <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={busy} onChange={(e) => onFile(e.target.files?.[0])} aria-label="Upload an image" />
                {busy && <span>Uploading...</span>}
              </div>
            )}
            {uploaded === null ? (
              <p>Loading...</p>
            ) : uploaded.length === 0 ? (
              <p>You have not uploaded a picture yet. Use the button above to add one.</p>
            ) : (
              <div className="mda-grid" style={{ marginTop: 12 }}>
                {uploaded.map((x) => (
                  <button key={x.id} type="button" className="mda-pick" onClick={() => onPick(x.url)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={x.url} alt={x.alt} loading="lazy" style={{ width: "100%", height: 100, objectFit: "contain" }} />
                    <small>{x.originalName || x.id}</small>
                    <strong style={{ color: "var(--adm-green)", fontSize: 13 }}>Use this picture</strong>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        {tab === "site" && (
          <>
            <label htmlFor="mda-q">Search by file name</label>
            <input id="mda-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
            {site === null ? (
              <p>Loading...</p>
            ) : (
              <>
                <p>
                  <small>
                    Showing {shown.list.length} of {shown.total}. Type to narrow the list.
                  </small>
                </p>
                <div className="mda-grid">
                  {shown.list.map((x) => (
                    <button key={x.path} type="button" className="mda-pick" onClick={() => onPick(x.path)}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={x.path} alt="" loading="lazy" style={{ width: "100%", height: 100, objectFit: "contain" }} />
                      <small>{x.path.replace("/assets/", "")}</small>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
