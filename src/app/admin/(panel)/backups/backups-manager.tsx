"use client";

import { useState } from "react";
import { DatabaseBackupIcon, DownloadIcon, ShieldCheckIcon, Trash2Icon } from "lucide-react";
import { errText, useAdmin, useApi, useMessage } from "@/components/admin/client";
import { When } from "@/components/admin/when";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Row = { name: string; createdAt: string; dbBytes: number; uploadsBytes: number | null; tables: number; rows: number; offsite: string | null };

const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);

export function BackupsManager({ initial }: { initial: Row[] }) {
  const api = useApi();
  const { csrf } = useAdmin();
  const m = useMessage();
  const [rows, setRows] = useState(initial);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  async function refresh() {
    const r = await api<{ backups: Row[] }>("/api/admin/backups");
    if (r.ok) setRows(r.data.backups);
  }
  async function create() {
    setBusy("create");
    const r = await api("/api/admin/backups", "POST");
    setBusy(null);
    if (r.ok) {
      m.ok("Backup made and checked.");
      await refresh();
    } else m.err(errText(r));
  }
  async function verify(b: Row) {
    setBusy(b.name);
    const r = await api<{ ok: boolean; problems: string[] }>(`/api/admin/backups/${b.name}/verify`, "POST");
    setBusy(null);
    if (!r.ok) return m.err(errText(r));
    if (r.data.ok) m.ok(`Backup ${b.name} is good. The files match and the database copy can be read.`);
    else m.err(`Backup ${b.name} has problems: ${r.data.problems.join(" ")}`);
  }
  async function remove(b: Row) {
    if (!password) return m.err("Type your own password first.");
    if (!window.confirm("Delete this backup? This cannot be undone.")) return;
    const r = await api(`/api/admin/backups/${b.name}`, "DELETE", { confirmPassword: password });
    if (r.ok) {
      m.ok("Deleted.");
      await refresh();
    } else m.err(errText(r));
  }
  async function download(b: Row, file: "db" | "uploads") {
    if (!password) return m.err("Type your own password first.");
    const res = await fetch(`/api/admin/backups/${b.name}/download`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json", "x-csrf-token": csrf },
      body: JSON.stringify({ confirmPassword: password, file }),
    });
    if (!res.ok) {
      try {
        return m.err(errText(await res.json()));
      } catch {
        return m.err("Download failed.");
      }
    }
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = `ais-backup-${b.name}-${file === "db" ? "db.dump" : "uploads.tar.gz"}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const actions = (b: Row, full?: boolean) => (
    <div className={full ? "flex flex-col gap-2" : "flex flex-wrap items-center justify-end gap-2"}>
      <Button variant="outline" className={full ? "w-full" : undefined} disabled={busy === b.name} onClick={() => verify(b)}>
        <ShieldCheckIcon data-icon="inline-start" />
        Check
      </Button>
      <Button variant="outline" className={full ? "w-full" : undefined} onClick={() => download(b, "db")}>
        <DownloadIcon data-icon="inline-start" />
        Download database
      </Button>
      {b.uploadsBytes !== null && (
        <Button variant="outline" className={full ? "w-full" : undefined} onClick={() => download(b, "uploads")}>
          <DownloadIcon data-icon="inline-start" />
          Download pictures
        </Button>
      )}
      <Button variant="destructive" className={full ? "w-full" : undefined} onClick={() => remove(b)}>
        <Trash2Icon data-icon="inline-start" />
        Delete
      </Button>
    </div>
  );
  const sizes = (b: Row) => `Database ${kb(b.dbBytes)}. Pictures ${b.uploadsBytes === null ? "none" : kb(b.uploadsBytes)}.`;
  const sample = rows[0]?.name ?? "<backup name>";

  return (
    <div className="flex flex-col gap-6">
      {m.el}
      <Card>
        <CardHeader>
          <CardTitle>Make a backup</CardTitle>
          <CardDescription>A backup is a copy of the database and of the uploaded pictures. It is checked as soon as it is made.</CardDescription>
          <CardAction>
            <Button onClick={create} disabled={busy === "create"}>
              <DatabaseBackupIcon data-icon="inline-start" />
              {busy === "create" ? "Making a backup..." : "Make a backup now"}
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Alert>
            <AlertDescription>A backup has password hashes and form messages in it. Keep it private.</AlertDescription>
          </Alert>
          <Field className="max-w-sm">
            <FieldLabel htmlFor="bp">Your password</FieldLabel>
            <Input id="bp" type="password" className="h-9" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <FieldDescription>Needed only to download or delete a backup.</FieldDescription>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your backups</CardTitle>
          <CardDescription>{rows.length === 1 ? "1 backup" : `${rows.length} backups`}, newest first. Old ones are removed after a while.</CardDescription>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <DatabaseBackupIcon />
                </EmptyMedia>
                <EmptyTitle>No backups yet.</EmptyTitle>
                <EmptyDescription>Press &quot;Make a backup now&quot; before you change big things.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Made</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((b) => (
                      <TableRow key={b.name}>
                        <TableCell>
                          <code>{b.name}</code>
                        </TableCell>
                        <TableCell>
                          <When iso={b.createdAt} />
                        </TableCell>
                        <TableCell>{sizes(b)}</TableCell>
                        <TableCell>{actions(b)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                {rows.map((b) => (
                  <li key={b.name}>
                    <Card size="sm" className="ring-1">
                      <CardHeader>
                        <CardTitle className="break-all">{b.name}</CardTitle>
                        <CardDescription>
                          <When iso={b.createdAt} />. {sizes(b)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>{actions(b, true)}</CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How to restore</CardTitle>
          <CardDescription>There is no restore button on purpose. A restore replaces your live data, so it is done by a person on the server, from a terminal.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm">
          <ol className="m-0 flex list-decimal flex-col gap-2 pl-5">
            <li>Stop the website. Make a fresh backup first.</li>
            <li>
              Try the restore on a new, empty database. This changes nothing until you add <code>--confirm</code>:
              <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-3 text-xs">{`npm run backup:restore -- ${sample} --target-url postgresql://USER@HOST/NEW_DATABASE --uploads-dir /path/to/new-empty-folder`}</pre>
            </li>
            <li>
              Look at the result. If it ends with <code>RESULT: OK</code>, point the website at the new database. To restore over the live database instead, add <code>--live</code> and <code>--confirm</code>, then sign everyone out.
            </li>
          </ol>
          <p className="m-0 text-muted-foreground">More detail: docs/BACKUP_RESTORE.md. Only a super admin can see this page.</p>
        </CardContent>
      </Card>
    </div>
  );
}
