"use client";

import { useState } from "react";
import { errText, useAdmin, useApi, useMessage } from "./client";
import type { FieldDef } from "@/lib/cms/schema";
import { ImageField } from "./image-field";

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

function blank(fields: FieldDef[]): Obj {
  const empty = (f: FieldDef): unknown =>
    f.type === "list" ? [] : f.type === "boolean" ? false : f.type === "number" ? (f.min ?? 0) : f.type === "select" ? (f.options[0]?.value ?? "") : "";
  return Object.fromEntries(fields.map((f) => [f.name, empty(f)]));
}

function FieldInput({ f, value, onChange, id }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void; id: string }) {
  if (f.type === "list") {
    const items = Array.isArray(value) ? (value as Obj[]) : [];
    return (
      <div>
        <label>{f.label}</label>
        {items.map((it, i) => (
          <div className="adm-list-item" key={i}>
            {f.fields.map((sub) => (
              <FieldInput
                key={sub.name}
                id={`${id}-${i}-${sub.name}`}
                f={sub}
                value={it[sub.name]}
                onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [sub.name]: v } : x)))}
              />
            ))}
            <div className="adm-row">
              <button type="button" className="sec" disabled={i === 0} onClick={() => onChange(move(items, i, i - 1))}>
                Up
              </button>
              <button type="button" className="sec" disabled={i === items.length - 1} onClick={() => onChange(move(items, i, i + 1))}>
                Down
              </button>
              <button type="button" className="sec" onClick={() => onChange(items.filter((_, j) => j !== i))}>
                Remove
              </button>
            </div>
          </div>
        ))}
        <div className="adm-row">
          <button type="button" className="sec" disabled={items.length >= (f.max ?? 50)} onClick={() => onChange([...items, blank(f.fields)])}>
            Add item
          </button>
        </div>
      </div>
    );
  }
  if (f.type === "boolean")
    return (
      <div>
        <label htmlFor={id}>
          <input id={id} type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} style={{ width: "auto", marginRight: 8 }} />
          {f.label}
        </label>
        {f.help && <small style={{ color: "#6b7280" }}>{f.help}</small>}
      </div>
    );
  if (f.type === "select")
    return (
      <div>
        <label htmlFor={id}>{f.label}</label>
        <select id={id} value={typeof value === "string" ? value : ""} onChange={(e) => onChange(e.target.value)}>
          {f.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {f.help && <small style={{ color: "#6b7280" }}>{f.help}</small>}
      </div>
    );
  if (f.type === "number")
    return (
      <div>
        <label htmlFor={id}>{f.label}</label>
        <input
          id={id}
          type="number"
          min={f.min}
          max={f.max}
          step={f.integer ? 1 : "any"}
          value={typeof value === "number" ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        />
        {f.help && <small style={{ color: "#6b7280" }}>{f.help}</small>}
      </div>
    );
  const text = typeof value === "string" ? value : "";
  if (f.type === "image") return <ImageField id={id} label={f.label} value={text} onChange={onChange} help={f.help ?? "A /path or https:// image URL."} />;
  const help =
    f.type === "richtext" ? "Markers: **bold**, [[green text]], new line = line break. No HTML." : f.type === "link" ? "https, http, mailto, tel, /path or #anchor." : f.help;
  return (
    <div>
      <label htmlFor={id}>{f.label}</label>
      {f.type === "textarea" || f.type === "richtext" ? (
        <textarea id={id} value={text} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} type="text" value={text} onChange={(e) => onChange(e.target.value)} />
      )}
      {help && <small style={{ color: "#6b7280" }}>{help}</small>}
    </div>
  );
}

function move<T>(a: T[], from: number, to: number) {
  const b = [...a];
  const [x] = b.splice(from, 1);
  b.splice(to, 0, x);
  return b;
}

export function SectionEditor({ initial }: { initial: Data }) {
  const api = useApi();
  const { csrf, permissions } = useAdmin();
  const m = useMessage();
  const can = (p: string) => permissions.includes(p);
  const [data, setData] = useState(initial);
  const [form, setForm] = useState<Obj>((initial.draft ?? initial.published ?? initial.defaults) as Obj);
  const [versions, setVersions] = useState<Version[] | null>(null);
  const [showJson, setShowJson] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [busy, setBusy] = useState(false);
  const base = `/api/admin/content/${encodeURIComponent(data.key)}`;

  async function run<T>(fn: () => Promise<{ ok: boolean } & Record<string, unknown>>, done: string) {
    setBusy(true);
    const r = (await fn()) as Awaited<ReturnType<typeof api<T>>>;
    setBusy(false);
    if (r.ok) m.ok(done);
    else m.err(errText(r));
    return r;
  }

  const content = () => {
    if (!showJson) return form;
    try {
      return JSON.parse(jsonText);
    } catch {
      m.err("The JSON is not valid.");
      return null;
    }
  };

  async function save() {
    const c = content();
    if (c === null) return null;
    const r = await run(() => api<Data>(base, "PUT", { content: c }), "Draft saved.");
    if (r.ok) {
      setData((r as { data: Data }).data);
      setForm(c);
    }
    return r;
  }

  async function loadVersions() {
    const r = await api<Version[]>(base + "/versions");
    if (r.ok) setVersions(r.data);
    else m.err(errText(r));
  }

  return (
    <>
      <h1>
        {data.page}: {data.label}
      </h1>
      <p>
        Key <code>{data.key}</code>. {data.published ? `Published ${data.publishedAt ? new Date(data.publishedAt).toLocaleString() : ""}.` : "Not published: the site uses its built-in text."}
      </p>
      {m.el}
      <div className="adm-card">
        {showJson ? (
          <>
            <label htmlFor="json">Raw JSON</label>
            <textarea id="json" style={{ minHeight: 320, fontFamily: "monospace" }} value={jsonText} onChange={(e) => setJsonText(e.target.value)} />
          </>
        ) : (
          data.fields.map((f) => <FieldInput key={f.name} id={`f-${f.name}`} f={f} value={form[f.name]} onChange={(v) => setForm({ ...form, [f.name]: v })} />)
        )}
        <div className="adm-row">
          {can("content.edit") && (
            <button disabled={busy} onClick={save}>
              Save draft
            </button>
          )}
          {can("content.read") && (
            <form method="post" action="/api/preview" target="_blank" style={{ margin: 0 }}>
              <input type="hidden" name="action" value="enter" />
              <input type="hidden" name="path" value="/" />
              <input type="hidden" name="_csrf" value={csrf} />
              <button type="submit" className="sec">
                Preview
              </button>
            </form>
          )}
          {can("content.publish") && (
            <button
              disabled={busy}
              onClick={async () => {
                if (!confirm("Publish this draft to the live site?")) return;
                const s = await save();
                if (!s || !s.ok) return;
                const r = await run(() => api(base + "/publish", "POST", {}), "Published. The site shows it now.");
                if (r.ok) {
                  setData({ ...data, published: form, publishedAt: new Date().toISOString() });
                  if (versions) loadVersions();
                }
              }}
            >
              Save and publish
            </button>
          )}
          <button
            type="button"
            className="sec"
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
            {showJson ? "Back to form" : "Edit as JSON"}
          </button>
          <button type="button" className="sec" onClick={() => setForm(data.defaults)}>
            Fill with built-in text
          </button>
          {can("content.delete") && (
            <button
              className="danger"
              disabled={busy}
              onClick={async () => {
                if (!confirm("Delete this section's draft and published content? The site goes back to its built-in text. Version history is kept.")) return;
                const r = await run(() => api(base, "DELETE"), "Deleted. The site uses its built-in text.");
                if (r.ok) {
                  setData({ ...data, draft: null, published: null, publishedAt: null });
                  setForm(data.defaults);
                }
              }}
            >
              Delete
            </button>
          )}
        </div>
        <p>
          <small>Preview opens the home page in a new tab with your draft. Use &quot;Exit preview&quot; in the bar at the bottom of that page.</small>
        </p>
      </div>

      <div className="adm-card">
        <h2 style={{ marginTop: 0 }}>Versions</h2>
        <button className="sec" onClick={loadVersions}>
          {versions ? "Refresh" : "Show versions"}
        </button>
        {versions && (
          <div className="adm-scroll">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>When</th>
                  <th>By</th>
                  <th>Note</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {versions.map((v) => (
                  <tr key={v.id}>
                    <td>{v.versionNo}</td>
                    <td>{new Date(v.createdAt).toLocaleString()}</td>
                    <td>{v.authorEmail ?? "-"}</td>
                    <td>{v.note || v.kind}</td>
                    <td>
                      {can("content.publish") && (
                        <button
                          className="sec"
                          disabled={busy}
                          onClick={async () => {
                            if (!confirm(`Roll back to version ${v.versionNo}? It becomes the live content as a new version.`)) return;
                            const r = await run(() => api(base + "/rollback", "POST", { versionId: v.id }), `Rolled back to v${v.versionNo}.`);
                            if (r.ok) {
                              const fresh = await api<Data>(base);
                              if (fresh.ok) {
                                setData(fresh.data);
                                setForm((fresh.data.draft ?? fresh.data.defaults) as Obj);
                                setShowJson(false);
                              }
                              loadVersions();
                            }
                          }}
                        >
                          Roll back
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {!versions.length && (
                  <tr>
                    <td colSpan={5}>Nothing published yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
