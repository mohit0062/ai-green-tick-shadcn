"use client";

import { useState } from "react";
import { FileCodeIcon, SaveIcon } from "lucide-react";
import { errText, useApi, useMessage } from "@/components/admin/client";
import { When } from "@/components/admin/when";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
    <div className="flex flex-col gap-6">
      {m.el}
      <Card>
        <CardHeader>
          <CardTitle>Step 1. Confirm it is you</CardTitle>
          <CardDescription>Your password is asked on every open, save and rollback.</CardDescription>
        </CardHeader>
        <CardContent>
          <Field className="max-w-sm">
            <FieldLabel htmlFor="cp">Your password</FieldLabel>
            <Input id="cp" type="password" className="h-9" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step 2. Pick a file</CardTitle>
          <CardDescription>{files.length} files can be opened. Type part of a name to find one.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Field>
            <FieldLabel htmlFor="cf">Find a file</FieldLabel>
            <Input id="cf" type="search" className="h-9" value={filter} onChange={(e) => setFilter(e.target.value)} />
          </Field>
          <ul className="m-0 max-h-56 list-none overflow-y-auto rounded-lg border p-0">
            {shown.map((f) => (
              <li key={f} className="border-b last:border-b-0">
                <button
                  type="button"
                  onClick={() => open(f)}
                  className="flex min-h-11 w-full items-center gap-2 bg-transparent px-3 text-left text-sm break-all text-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FileCodeIcon className="size-4 shrink-0 text-muted-foreground" />
                  {f}
                </button>
              </li>
            ))}
            {shown.length === 0 && <li className="p-3 text-sm text-muted-foreground">No file has that name.</li>}
          </ul>
        </CardContent>
      </Card>

      {path && (
        <Card>
          <CardHeader>
            <CardTitle className="break-all">Step 3. Change {path}</CardTitle>
            <CardDescription>Check your change first, then save. Every save is kept as a version.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="code-text">File text</FieldLabel>
              <Textarea id="code-text" className="code-area" spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} />
              <FieldDescription>This is the real file on this computer.</FieldDescription>
            </Field>
            {syntax && <p className="m-0 text-sm text-foreground">{syntax.ok ? "Syntax check passed." : "Syntax errors: " + syntax.errors.map((e) => `line ${e.line}: ${e.message}`).join("; ")}</p>}
            {diff !== null && (
              <pre className="code-diff m-0">
                {diff === ""
                  ? "No change."
                  : diff.split("\n").map((l, i) => (
                      <div key={i} className={l.startsWith("+") ? "add" : l.startsWith("-") ? "del" : undefined}>
                        {l}
                      </div>
                    ))}
              </pre>
            )}
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <Button variant="outline" onClick={preview}>
              Check my change
            </Button>
            <Button onClick={save}>
              <SaveIcon data-icon="inline-start" />
              Save
            </Button>
          </CardFooter>
        </Card>
      )}

      {path && (
        <Card>
          <CardHeader>
            <CardTitle>Older versions</CardTitle>
            <CardDescription>Put an older text back if a change went wrong.</CardDescription>
          </CardHeader>
          <CardContent>
            {versions.length === 0 ? (
              <p className="m-0 text-sm text-muted-foreground">No versions yet.</p>
            ) : (
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {versions.map((x) => (
                  <li key={x.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
                    <span className="min-w-0 text-sm text-foreground">
                      #{x.id} {x.kind}
                      <span className="block text-xs break-all text-muted-foreground">
                        <When iso={x.createdAt} /> by {x.authorEmail ?? "-"}
                      </span>
                    </span>
                    <Button variant="outline" onClick={() => rollback(x.id)}>
                      Restore this text
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
