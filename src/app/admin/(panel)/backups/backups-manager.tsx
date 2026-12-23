"use client";

import { useState } from "react";
import { errText, useAdmin, useApi, useMessage } from "@/components/admin/client";
import { When } from "@/components/admin/when";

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

  return (
    <>
      {m.el}
      <div className="adm-card">
        <p>
          A backup holds the database and a copy of the uploads folder. It has password hashes and form leads in it: keep it private. The last 10 are kept. To restore, stop the
          server and run <code>node scripts/restore-db.mjs &lt;name&gt; --confirm-server-stopped</code>. There is no restore button on purpose.
        </p>
        <div className="adm-row">
          <button onClick={create}>Make a backup now</button>
        </div>
        <label htmlFor="bp">Your password (needed to download or delete)</label>
        <input id="bp" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Made</th>
              <th>Database</th>
              <th>Uploads</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.id}>
                <td>
                  <code>{b.name}</code> {b.preRestore && <span className="adm-badge gray">before restore</span>} {!b.filesPresent && <span className="adm-badge gray">files missing</span>}
                </td>
                <td><When iso={b.createdAt} /></td>
                <td>{kb(b.dbBytes)}</td>
                <td>
                  {b.uploadFiles} files, {kb(b.uploadBytes)}
                </td>
                <td>
                  <div className="adm-row">
                    {b.filesPresent && (
                      <button className="sec" onClick={() => download(b)}>
                        Download database
                      </button>
                    )}
                    <button className="danger" onClick={() => remove(b.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={5}>No backups yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
