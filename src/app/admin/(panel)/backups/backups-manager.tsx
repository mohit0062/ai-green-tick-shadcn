"use client";

import { useState } from "react";
import { DatabaseBackupIcon, DownloadIcon, Trash2Icon } from "lucide-react";
import { errText, useAdmin, useApi, useMessage } from "@/components/admin/client";
import { When } from "@/components/admin/when";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Row = { id: number; name: string; createdAt: string; dbBytes: number; uploadFiles: number; uploadBytes: number; preRestore: boolean; filesPresent: boolean };

const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);

export function BackupsManager({ initial }: { initial: Row[] }) {
  const api = useApi();
  const { csrf } = useAdmin();
  const m = useMessage();
  const [rows, setRows] = useState(initial);
  const [password, setPassword] = useState("");

  async function refresh() {
    const r = await api<{ backups: Row[] }>("/api/admin/backups");
    if (r.ok) setRows(r.data.backups);
  }
  async function create() {
    const r = await api("/api/admin/backups", "POST");
    if (r.ok) {
      m.ok("Backup made.");
      await refresh();
    } else m.err(errText(r));
  }
  async function remove(id: number) {
    if (!password) return m.err("Type your own password first.");
    if (!window.confirm("Delete this backup? This cannot be undone.")) return;
    const r = await api(`/api/admin/backups/${id}`, "DELETE", { confirmPassword: password });
    if (r.ok) {
      m.ok("Deleted.");
      await refresh();
    } else m.err(errText(r));
  }
  async function download(b: Row) {
    if (!password) return m.err("Type your own password first.");
    const res = await fetch(`/api/admin/backups/${b.id}/download`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json", "x-csrf-token": csrf },
      body: JSON.stringify({ confirmPassword: password }),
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
    a.download = `ais-backup-${b.name}.db`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const badges = (b: Row) => (
    <>
      {b.preRestore && <Badge variant="secondary">Before restore</Badge>}
      {!b.filesPresent && <Badge variant="outline">Files missing</Badge>}
    </>
  );
  const actions = (b: Row, full?: boolean) => (
    <div className={full ? "flex flex-col gap-2" : "flex flex-wrap items-center justify-end gap-2"}>
      {b.filesPresent && (
        <Button variant="outline" className={full ? "w-full" : undefined} onClick={() => download(b)}>
          <DownloadIcon data-icon="inline-start" />
          Download database
        </Button>
      )}
      <Button variant="destructive" className={full ? "w-full" : undefined} onClick={() => remove(b.id)}>
        <Trash2Icon data-icon="inline-start" />
        Delete
      </Button>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      {m.el}
      <Card>
        <CardHeader>
          <CardTitle>Make a backup</CardTitle>
          <CardDescription>A backup holds the database and a copy of the uploads folder. The last 10 are kept.</CardDescription>
          <CardAction>
            <Button onClick={create}>
              <DatabaseBackupIcon data-icon="inline-start" />
              Make a backup now
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Alert>
            <AlertDescription>
              A backup has password hashes and form leads in it. Keep it private. There is no restore button on purpose. To restore, stop the server and run{" "}
              <code>node scripts/restore-db.mjs &lt;name&gt; --confirm-server-stopped</code>
            </AlertDescription>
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
          <CardDescription>{rows.length === 1 ? "1 backup" : `${rows.length} backups`}, newest first.</CardDescription>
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
                      <TableHead>Database</TableHead>
                      <TableHead>Uploads</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell>
                          <span className="flex flex-wrap items-center gap-2">
                            <code>{b.name}</code>
                            {badges(b)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <When iso={b.createdAt} />
                        </TableCell>
                        <TableCell>{kb(b.dbBytes)}</TableCell>
                        <TableCell>
                          {b.uploadFiles} files, {kb(b.uploadBytes)}
                        </TableCell>
                        <TableCell>{actions(b)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                {rows.map((b) => (
                  <li key={b.id}>
                    <Card size="sm" className="ring-1">
                      <CardHeader>
                        <CardTitle className="break-all">{b.name}</CardTitle>
                        <CardDescription>
                          <When iso={b.createdAt} />. Database {kb(b.dbBytes)}. Uploads: {b.uploadFiles} files, {kb(b.uploadBytes)}.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3">
                        <span className="flex flex-wrap gap-2 empty:hidden">{badges(b)}</span>
                        {actions(b, true)}
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
