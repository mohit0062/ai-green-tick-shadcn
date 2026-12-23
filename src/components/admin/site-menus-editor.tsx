"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "./client";
import type { MenuDoc, MenuItem } from "@/lib/cms/site-content";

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
    if (!confirm("Go back to the built-in menu? Your saved menu is removed (it stays in the audit log).")) return;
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
    <div className="adm-card">
      <h2 style={{ marginTop: 0, textTransform: "capitalize" }}>
        {data.name} menu {data.custom ? <span className="adm-badge">customised</span> : <span className="adm-badge gray">built-in</span>}
      </h2>
      {m.el}
      {items.map((it, i) => (
        <div className="adm-list-item" key={i}>
          <label htmlFor={`${data.name}-${i}-l`}>{data.name === "footer" ? "Column or link title" : "Menu title"}</label>
          <input id={`${data.name}-${i}-l`} value={it.label} disabled={!canEdit} onChange={(e) => setItem(i, { label: e.target.value })} />
          <label htmlFor={`${data.name}-${i}-h`}>Link</label>
          <input id={`${data.name}-${i}-h`} value={it.href} disabled={!canEdit} onChange={(e) => setItem(i, { href: e.target.value })} />
          <small >If this item has sub-links, this link is not used: type # here. Otherwise start with https://, or write a page such as /pricing.</small>
          {(it.children ?? []).map((c, k) => (
            <div className="adm-list-item" key={k}>
              <label htmlFor={`${data.name}-${i}-${k}-l`}>Sub-link title</label>
              <input
                id={`${data.name}-${i}-${k}-l`}
                value={c.label}
                disabled={!canEdit}
                onChange={(e) => setItem(i, { children: it.children!.map((x, j) => (j === k ? { ...x, label: e.target.value } : x)) })}
              />
              <label htmlFor={`${data.name}-${i}-${k}-h`}>Sub-link address</label>
              <input
                id={`${data.name}-${i}-${k}-h`}
                value={c.href}
                disabled={!canEdit}
                onChange={(e) => setItem(i, { children: it.children!.map((x, j) => (j === k ? { ...x, href: e.target.value } : x)) })}
              />
              {canEdit && (
                <div className="adm-row">
                  <button type="button" className="sec" disabled={k === 0} onClick={() => setItem(i, { children: move(it.children!, k, k - 1) })}>
                    Up
                  </button>
                  <button type="button" className="sec" disabled={k === it.children!.length - 1} onClick={() => setItem(i, { children: move(it.children!, k, k + 1) })}>
                    Down
                  </button>
                  <button type="button" className="sec" onClick={() => setItem(i, { children: it.children!.filter((_, j) => j !== k) })}>
                    Remove sub-link
                  </button>
                </div>
              )}
            </div>
          ))}
          {canEdit && (
            <div className="adm-row">
              <button type="button" className="sec" disabled={(it.children?.length ?? 0) >= 20} onClick={() => setItem(i, { children: [...(it.children ?? []), { label: "", href: "/" }] })}>
                Add sub-link
              </button>
              <button type="button" className="sec" disabled={i === 0} onClick={() => setItems(move(items, i, i - 1))}>
                Up
              </button>
              <button type="button" className="sec" disabled={i === items.length - 1} onClick={() => setItems(move(items, i, i + 1))}>
                Down
              </button>
              <button type="button" className="sec" onClick={() => setItems(items.filter((_, j) => j !== i))}>
                Remove item
              </button>
            </div>
          )}
        </div>
      ))}
      {canEdit && (
        <div className="adm-row">
          <button type="button" className="sec" disabled={items.length >= 30} onClick={() => setItems([...items, { label: "", href: "/" }])}>
            Add item
          </button>
          <button disabled={busy} onClick={save}>
            Save menu
          </button>
          <button type="button" className="sec" disabled={busy || !data.custom} onClick={reset}>
            Reset to built-in
          </button>
        </div>
      )}
    </div>
  );
}

export function SiteMenusEditor({ header, footer, canEdit }: { header: Loaded; footer: Loaded; canEdit: boolean }) {
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Menus</h1>
          <p>The links in the top bar and the footer. Changes go live when you save. Icons, descriptions and the banner of a dropdown stay as they are.</p>
        </div>
      </div>
      <MenuEditor initial={header} canEdit={canEdit} />
      <MenuEditor initial={footer} canEdit={canEdit} />
    </>
  );
}
