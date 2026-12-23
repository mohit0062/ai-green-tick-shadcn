"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "@/components/admin/client";
import { When } from "@/components/admin/when";

type Syntax = { ok: boolean; errors: { line: number; col: number; message: string }[] };
type Version = { id: number; kind: string; createdAt: string; authorEmail: string | null; sha256: string };

export function CodeEditor({ files }: { files: string[] }) {
  const api = useApi();
  const m = useMessage();
  const [password, setPassword] = useState("");
  const [filter, setFilter] = useState("");
  const [path, setPath] = useState("");
  const [text, setText] = useState("");
  const [baseSha, setBaseSha] = useState("");
  const [diff, setDiff] = useState<string | null>(null);
  const [syntax, setSyntax] = useState<Syntax | null>(null);
  const [versions, setVersions] = useState<Version[]>([]);

  const shown = files.filter((f) => f.toLowerCase().includes(filter.toLowerCase())).slice(0, 200);

  async function loadVersions(p: string) {
    const r = await api<{ versions: Version[] }>(`/api/admin/code/versions?path=${encodeURIComponent(p)}`);
    if (r.ok) setVersions(r.data.versions);
  }
  async function open(p: string) {
    if (!password) return m.err("Type your own password first.");
    const r = await api<{ path: string; content: string; sha256: string }>("/api/admin/code/read", "POST", { path: p, confirmPassword: password });
    if (!r.ok) return m.err(errText(r));
    setPath(r.data.path);
    setText(r.data.content);
    setBaseSha(r.data.sha256);
    setDiff(null);
    setSyntax(null);
    m.ok(`Opened ${r.data.path}`);
    await loadVersions(r.data.path);
  }
  async function preview() {
    if (!password) return m.err("Type your own password first.");
    const r = await api<{ diff: string; syntax: Syntax }>("/api/admin/code/preview", "POST", { path, content: text, confirmPassword: password });
    if (!r.ok) return m.err(errText(r));
    setDiff(r.data.diff);
    setSyntax(r.data.syntax);
  }
  async function save() {
    if (!password) return m.err("Type your own password first.");
    const r = await api<{ sha256: string }>("/api/admin/code/save", "POST", { path, content: text, baseSha256: baseSha, confirmPassword: password });
    if (!r.ok) return m.err(errText(r));
    setBaseSha(r.data.sha256);
    setDiff(null);
    m.ok("Saved. The previous text is kept as a version.");
    await loadVersions(path);
  }
  async function rollback(id: number) {
    if (!password) return m.err("Type your own password first.");
    if (!window.confirm("Write this older version back to the file?")) return;
    const r = await api("/api/admin/code/rollback", "POST", { versionId: id, confirmPassword: password });
    if (!r.ok) return m.err(errText(r));
    m.ok("Rolled back (stored as a new version).");
    await open(path);
  }

  return (
    <>
      {m.el}
      <div className="adm-card">
        <label htmlFor="cp">Your password (asked on every open, save and rollback)</label>
        <input id="cp" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className="adm-card">
        <label htmlFor="cf">Find a file ({files.length} available)</label>
        <input id="cf" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <div className="adm-scroll" style={{ maxHeight: "12rem" }}>
          {shown.map((f) => (
            <div key={f}>
              <button className="sec" onClick={() => open(f)}>
                {f}
              </button>
            </div>
          ))}
        </div>
      </div>
      {path && (
        <div className="adm-card">
          <h3>{path}</h3>
          <textarea className="code-area" spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} aria-label={`Text of ${path}`} />
          <div className="adm-row">
            <button className="sec" onClick={preview}>
              Preview (diff + syntax)
            </button>
            <button onClick={save}>Save</button>
          </div>
          {syntax && (
            <p>
              {syntax.ok ? "Syntax check passed." : "Syntax errors: " + syntax.errors.map((e) => `line ${e.line}: ${e.message}`).join("; ")}
            </p>
          )}
          {diff !== null && (
            <pre className="code-diff">
              {diff === ""
                ? "No change."
                : diff.split("\n").map((l, i) => (
                    <div key={i} className={l.startsWith("+") ? "add" : l.startsWith("-") ? "del" : undefined}>
                      {l}
                    </div>
                  ))}
            </pre>
          )}
          <h3>Versions</h3>
          <table className="adm-table">
            <tbody>
              {versions.map((x) => (
                <tr key={x.id}>
                  <td>#{x.id}</td>
                  <td>{x.kind}</td>
                  <td><When iso={x.createdAt} /></td>
                  <td>{x.authorEmail ?? "-"}</td>
                  <td>
                    <button className="sec" onClick={() => rollback(x.id)}>
                      Restore this text
                    </button>
                  </td>
                </tr>
              ))}
              {!versions.length && (
                <tr>
                  <td>No versions yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
