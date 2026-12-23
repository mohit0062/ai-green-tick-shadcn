"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "./client";

type Role = { id: number; key: string; name: string; description: string; builtin: boolean; permissions: string[]; userCount: number };
type Perm = { key: string; description: string; group: string };

export function RolesManager({ roles, permissions, canManage }: { roles: Role[]; permissions: Perm[]; canManage: boolean }) {
  const api = useApi();
  const m = useMessage();
  const [confirm, setConfirm] = useState("");
  const [editing, setEditing] = useState<{ id: number | null; name: string; description: string; permissions: string[] } | null>(null);

  async function save() {
    if (!editing) return;
    if (!confirm) return m.err("Type your own password first.");
    const body = { name: editing.name, description: editing.description, permissions: editing.permissions, confirmPassword: confirm };
    const r = editing.id ? await api(`/api/admin/roles/${editing.id}`, "PUT", body) : await api("/api/admin/roles", "POST", body);
    if (r.ok) {
      m.ok("Saved.");
      setTimeout(() => window.location.reload(), 600);
    } else m.err(errText(r));
  }
  async function remove(id: number) {
    if (!confirm) return m.err("Type your own password first.");
    if (!window.confirm("Delete this role?")) return;
    const r = await api(`/api/admin/roles/${id}`, "DELETE", { confirmPassword: confirm });
    if (r.ok) window.location.reload();
    else m.err(errText(r));
  }

  const groups = [...new Set(permissions.map((p) => p.group))];
  return (
    <>
      {m.el}
      {canManage && (
        <div className="adm-card">
          <label htmlFor="cp">Your password (needed for changes)</label>
          <input id="cp" type="password" autoComplete="current-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
      )}
      {roles.map((r) => (
        <div className="adm-card" key={r.id}>
          <h3>
            {r.name} {r.builtin && <span className="adm-badge gray">built-in</span>}
          </h3>
          <p>
            {r.description} ({r.userCount} user{r.userCount === 1 ? "" : "s"})
          </p>
          <p>
            <small>{r.key === "super_admin" ? "All permissions, including ones added later." : r.permissions.join(", ") || "No permissions."}</small>
          </p>
          {canManage && !r.builtin && (
            <div className="adm-row">
              <button className="sec" onClick={() => setEditing({ id: r.id, name: r.name, description: r.description, permissions: r.permissions })}>
                Edit
              </button>
              <button className="danger" onClick={() => remove(r.id)}>
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
      {canManage && !editing && (
        <button onClick={() => setEditing({ id: null, name: "", description: "", permissions: [] })}>New custom role</button>
      )}
      {editing && (
        <div className="adm-card">
          <h2 style={{ marginTop: 0 }}>{editing.id ? "Edit role" : "New role"}</h2>
          <label htmlFor="r-name">Name</label>
          <input id="r-name" type="text" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
          <label htmlFor="r-desc">Description</label>
          <input id="r-desc" type="text" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          {groups.map((g) => (
            <fieldset key={g} style={{ border: "1px solid #e5e7eb", borderRadius: 8, marginTop: 12 }}>
              <legend>{g}</legend>
              {permissions
                .filter((p) => p.group === g)
                .map((p) => (
                  <label key={p.key} style={{ fontWeight: 400, display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <input
                      type="checkbox"
                      checked={editing.permissions.includes(p.key)}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          permissions: e.target.checked ? [...editing.permissions, p.key] : editing.permissions.filter((x) => x !== p.key),
                        })
                      }
                    />
                    <span>
                      <code>{p.key}</code> {p.description}
                    </span>
                  </label>
                ))}
            </fieldset>
          ))}
          <div className="adm-row">
            <button onClick={save}>Save role</button>
            <button className="sec" onClick={() => setEditing(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
