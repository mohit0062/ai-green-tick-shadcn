"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { errText, useAdmin, useApi } from "./client";
import type { FieldDef } from "@/lib/cms/schema";
import { ImageField } from "./image-field";
import { When } from "./when";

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
type Note = { kind: "ok" | "err"; text: string } | null;
type State = "builtin" | "draft" | "live";

function blank(fields: FieldDef[]): Obj {
  const empty = (f: FieldDef): unknown =>
    f.type === "list" ? [] : f.type === "boolean" ? false : f.type === "number" ? (f.min ?? 0) : f.type === "select" ? (f.options[0]?.value ?? "") : "";
  return Object.fromEntries(fields.map((f) => [f.name, empty(f)]));
}

function move<T>(a: T[], from: number, to: number) {
  const b = [...a];
  const [x] = b.splice(from, 1);
  b.splice(to, 0, x);
  return b;
}

function FieldInput({ f, value, onChange, id }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void; id: string }) {
  if (f.type === "list") {
    const items = Array.isArray(value) ? (value as Obj[]) : [];
    return (
      <div role="group" aria-label={f.label}>
        {items.length === 0 && <p className="adm-hint">Nothing here yet.</p>}
        {items.map((it, i) => (
          <div className="adm-list-item" key={i}>
            <div className="adm-list-top">
              <strong>
                {f.label} {i + 1}
              </strong>
              <div className="adm-list-tools">
                <button type="button" className="sec icon" aria-label={`Move ${f.label} ${i + 1} up`} disabled={i === 0} onClick={() => onChange(move(items, i, i - 1))}>
                  <ArrowUp size={16} />
                </button>
                <button type="button" className="sec icon" aria-label={`Move ${f.label} ${i + 1} down`} disabled={i === items.length - 1} onClick={() => onChange(move(items, i, i + 1))}>
                  <ArrowDown size={16} />
                </button>
                <button type="button" className="danger icon" aria-label={`Remove ${f.label} ${i + 1}`} onClick={() => onChange(items.filter((_, j) => j !== i))}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            {f.fields.map((sub) => (
              <FieldInput
                key={sub.name}
                id={`${id}-${i}-${sub.name}`}
                f={sub}
                value={it[sub.name]}
                onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [sub.name]: v } : x)))}
              />
            ))}
          </div>
        ))}
        <div className="adm-row">
          <button type="button" className="sec" disabled={items.length >= (f.max ?? 50)} onClick={() => onChange([...items, blank(f.fields)])}>
            Add another
          </button>
          {items.length >= (f.max ?? 50) && <small>You reached the limit of {f.max ?? 50}.</small>}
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
        {f.help && <small>{f.help}</small>}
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
        {f.help && <small>{f.help}</small>}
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
        {f.help && <small>{f.help}</small>}
      </div>
    );
  const text = typeof value === "string" ? value : "";
  if (f.type === "image") return <ImageField id={id} label={f.label} value={text} onChange={onChange} help={f.help ?? "Choose a picture from your library, or paste its web address."} />;
  const help =
    f.type === "richtext"
      ? "Put [[double brackets]] around words to show them in green. Put **two stars** around words to make them bold."
      : f.type === "link"
        ? "Start with https://, or write a page of this site such as /pricing."
        : f.help;
  return (
    <div>
      <label htmlFor={id}>{f.label}</label>
      {f.type === "textarea" || f.type === "richtext" ? (
        <textarea id={id} value={text} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} type="text" value={text} onChange={(e) => onChange(e.target.value)} />
      )}
      {help && <small>{help}</small>}
    </div>
  );
}

/** Folds the flat field list into a few plain-word groups. The order of the first field in each group is kept. */
function groupFields(fields: FieldDef[]) {
  const groups: { title: string; fields: FieldDef[] }[] = [];
  const add = (title: string, f: FieldDef) => {
    const g = groups.find((x) => x.title === title);
    if (g) g.fields.push(f);
    else groups.push({ title, fields: [f] });
  };
  for (const f of fields) {
    if (f.type === "list") add(f.label, f);
    else if (f.type === "image") add("Pictures", f);
    else if (f.type === "link") add("Buttons and links", f);
    else add("Words and settings", f);
  }
  return groups;
}

export function SectionEditor({ initial, previewPath = "/" }: { initial: Data; previewPath?: string }) {
  const api = useApi();
  const { csrf, permissions } = useAdmin();
  const can = (p: string) => permissions.includes(p);
  const [data, setData] = useState(initial);
  const start = (initial.draft ?? initial.published ?? initial.defaults) as Obj;
  const [form, setForm] = useState<Obj>(start);
  const [saved, setSaved] = useState<string>(JSON.stringify(start));
  const [state, setState] = useState<State>(initial.draft ? "draft" : initial.published ? "live" : "builtin");
  const [note, setNote] = useState<Note>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [versions, setVersions] = useState<Version[] | null>(null);
  const [showJson, setShowJson] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [busy, setBusy] = useState(false);
  const [phone, setPhone] = useState(false);
  const previewForm = useRef<HTMLFormElement>(null);
  const base = `/api/admin/content/${encodeURIComponent(data.key)}`;
  const groups = useMemo(() => groupFields(data.fields), [data.fields]);
  const dirty = !showJson && JSON.stringify(form) !== saved;
  const canPreview = can("content.read");

  // The live page is the real site in draft mode. It shows the last saved draft, so it reloads after every save.
  const reloadPreview = () => previewForm.current?.requestSubmit();
  useEffect(() => {
    if (canPreview) reloadPreview();
  }, [canPreview]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const fail = (what: string, r: Parameters<typeof errText>[0]) => setNote({ kind: "err", text: `${what} ${errText(r)} Check the fields and try again.` });

  const content = () => {
    if (!showJson) return form;
    try {
      return JSON.parse(jsonText);
    } catch {
      setNote({ kind: "err", text: "Not saved. The advanced text is not valid JSON. Fix the brackets and quotes, or go back to the form." });
      return null;
    }
  };

  async function save(): Promise<boolean> {
    const c = content();
    if (c === null) return false;
    setBusy(true);
    const r = await api<Data>(base, "PUT", { content: c });
    setBusy(false);
    if (!r.ok) {
      fail("Not saved.", r);
      return false;
    }
    setData(r.data);
    setForm(c);
    setSaved(JSON.stringify(c));
    setState("draft");
    setSavedAt(new Date().toISOString());
    setNote({ kind: "ok", text: "Draft saved." });
    reloadPreview();
    return true;
  }

  async function publish() {
    if (!confirm("Publish now? Visitors will see this text on the live site.")) return;
    if (!(await save())) return;
    setBusy(true);
    const r = await api(base + "/publish", "POST", {});
    setBusy(false);
    if (!r.ok) return fail("Saved as a draft, but not published.", r);
    setData((d) => ({ ...d, published: form, publishedAt: new Date().toISOString() }));
    setState("live");
    setNote({ kind: "ok", text: "Published. Visitors see it now." });
    if (versions) loadVersions();
  }

  async function loadVersions() {
    const r = await api<Version[]>(base + "/versions");
    if (r.ok) setVersions(r.data);
    else fail("Could not load the history.", r);
  }

  const status =
    note?.kind === "err"
      ? { dot: "err", text: note.text }
      : dirty
        ? { dot: "draft", text: "You have changes that are not saved yet." }
        : note?.kind === "ok"
          ? { dot: "ok", text: state === "live" ? note.text : `${note.text} Visitors still see the old text.` }
          : state === "draft"
            ? { dot: "draft", text: "A draft is saved. Visitors still see the old text." }
            : state === "live"
              ? { dot: "ok", text: "Live. Visitors see this text." }
              : { dot: "ok", text: "Visitors see the built-in text. Change it, save, then publish." };

  return (
    <>
      <div className="adm-editor">
        <div className="adm-editor-form">
          <p className="adm-crumbs">
            <Link href="/admin/content">Page text</Link> › {data.page} page
          </p>
          <h1>{data.label}</h1>
          {note?.kind === "err" && (
            <div className="adm-msg err" role="alert">
              {note.text}
            </div>
          )}
          {showJson ? (
            <div className="adm-card">
              <label htmlFor="json" style={{ marginTop: 0 }}>
                Advanced: all of this section as text (JSON)
              </label>
              <textarea id="json" style={{ minHeight: 320 }} value={jsonText} onChange={(e) => setJsonText(e.target.value)} />
            </div>
          ) : (
            groups.map((g, gi) => {
              const list = g.fields.length === 1 && g.fields[0].type === "list" ? (value(form, g.fields[0]) as unknown[]).length : null;
              return (
                <details className="adm-group" key={g.title} open={gi === 0}>
                  <summary>
                    {g.title}
                    {list !== null ? ` (${list})` : ""}
                  </summary>
                  <div className="adm-group-body">
                    {g.fields.map((f) => (
                      <FieldInput key={f.name} id={`f-${f.name}`} f={f} value={form[f.name]} onChange={(v) => setForm({ ...form, [f.name]: v })} />
                    ))}
                  </div>
                </details>
              );
            })
          )}

          <details
            className="adm-group"
            onToggle={(e) => {
              if ((e.target as HTMLDetailsElement).open && !versions) loadVersions();
            }}
          >
            <summary>History and undo</summary>
            <div className="adm-group-body">
              {!versions ? (
                <p className="adm-hint">Loading...</p>
              ) : versions.length === 0 ? (
                <p className="adm-hint">Nothing was published yet. Every publish is kept here, so you can go back.</p>
              ) : (
                <div className="adm-scroll">
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Version</th>
                        <th>When</th>
                        <th>By</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {versions.map((v) => (
                        <tr key={v.id}>
                          <td>{v.versionNo}</td>
                          <td>
                            <When iso={v.createdAt} />
                          </td>
                          <td>{v.authorEmail ?? "-"}</td>
                          <td>
                            {can("content.publish") && (
                              <button
                                className="sec"
                                disabled={busy}
                                onClick={async () => {
                                  if (!confirm(`Go back to version ${v.versionNo}? It goes live now, as a new version. Nothing is lost.`)) return;
                                  setBusy(true);
                                  const r = await api(base + "/rollback", "POST", { versionId: v.id });
                                  setBusy(false);
                                  if (!r.ok) return fail("Could not go back.", r);
                                  const fresh = await api<Data>(base);
                                  if (fresh.ok) {
                                    const next = (fresh.data.draft ?? fresh.data.published ?? fresh.data.defaults) as Obj;
                                    setData(fresh.data);
                                    setForm(next);
                                    setSaved(JSON.stringify(next));
                                    setState(fresh.data.draft ? "draft" : fresh.data.published ? "live" : "builtin");
                                    setShowJson(false);
                                    reloadPreview();
                                  }
                                  setNote({ kind: "ok", text: `Went back to version ${v.versionNo}.` });
                                  loadVersions();
                                }}
                              >
                                Go back to this
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </details>
        </div>

        <div className="adm-preview">
          <div className="adm-preview-head">
            <span className="adm-badge">Live preview</span>
            <button type="button" className={phone ? "sec" : ""} aria-pressed={!phone} onClick={() => setPhone(false)}>
              Desktop
            </button>
            <button type="button" className={phone ? "" : "sec"} aria-pressed={phone} onClick={() => setPhone(true)}>
              Phone
            </button>
            <small>Shows your last saved draft. Save to update it.</small>
          </div>
          {canPreview ? (
            <div className={`adm-preview-frame${phone ? " phone" : ""}`}>
              <div className="adm-preview-url">Your site: {previewPath}</div>
              <iframe name="adm-preview-frame" title={`Preview of ${data.label}`} />
            </div>
          ) : (
            <div className="adm-empty">
              <strong>Preview is not available for your role.</strong>
              <p>Ask a super admin if you need to see drafts.</p>
            </div>
          )}
          <form ref={previewForm} method="post" action="/api/preview" target="adm-preview-frame" hidden>
            <input type="hidden" name="action" value="enter" />
            <input type="hidden" name="path" value={previewPath} />
            <input type="hidden" name="_csrf" value={csrf} />
          </form>
        </div>
      </div>

      <div className="adm-publishbar">
        <div className="adm-status" role={note?.kind === "err" ? "alert" : "status"}>
          <span className={`adm-dot ${status.dot}`} aria-hidden="true" />
          <span>
            <strong>{status.text}</strong>
            {savedAt && note?.kind === "ok" && (
              <>
                {" "}
                <small>
                  <When iso={savedAt} />
                </small>
              </>
            )}
          </span>
        </div>
        <div className="adm-publishbar-actions">
          <details className="adm-more">
            <summary>More</summary>
            <div className="adm-more-pop">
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
                {showJson ? "Back to the form" : "Advanced: edit as text"}
              </button>
              <button
                type="button"
                className="sec"
                onClick={() => {
                  if (confirm("Replace what is in the form with the built-in text? Nothing changes until you save.")) setForm(data.defaults);
                }}
              >
                Fill with built-in text
              </button>
              {can("content.delete") && (
                <button
                  type="button"
                  className="danger"
                  disabled={busy}
                  onClick={async () => {
                    if (!confirm("Remove your draft and the published text of this section? The site goes back to its built-in text. The history is kept.")) return;
                    setBusy(true);
                    const r = await api(base, "DELETE");
                    setBusy(false);
                    if (!r.ok) return fail("Not removed.", r);
                    setData({ ...data, draft: null, published: null, publishedAt: null });
                    setForm(data.defaults);
                    setSaved(JSON.stringify(data.defaults));
                    setState("builtin");
                    setNote({ kind: "ok", text: "Removed. The site uses its built-in text." });
                    reloadPreview();
                  }}
                >
                  Remove my text
                </button>
              )}
            </div>
          </details>
          {canPreview && (
            <form method="post" action="/api/preview" target="_blank" style={{ margin: 0, display: "contents" }}>
              <input type="hidden" name="action" value="enter" />
              <input type="hidden" name="path" value={previewPath} />
              <input type="hidden" name="_csrf" value={csrf} />
              <button type="submit" className="sec">
                Preview on site
              </button>
            </form>
          )}
          {can("content.edit") && (
            <button type="button" className="sec" disabled={busy || !dirty} onClick={save}>
              Save draft
            </button>
          )}
          {can("content.publish") && (
            <button type="button" disabled={busy || (!dirty && state === "live")} onClick={publish}>
              Publish
            </button>
          )}
        </div>
      </div>
    </>
  );
}

function value(form: Obj, f: FieldDef) {
  const v = form[f.name];
  return Array.isArray(v) ? v : [];
}
