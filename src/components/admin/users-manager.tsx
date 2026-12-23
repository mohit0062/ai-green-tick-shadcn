"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "./client";
import { When } from "./when";

type User = { id: number; email: string; name: string; roleId: number; roleName: string; disabled: boolean; lastLoginAt: string | null };
type Role = { id: number; name: string };

export function UsersManager({ users, roles, canManage, meId }: { users: User[]; roles: Role[]; canManage: boolean; meId: number }) {
  const api = useApi();
  const m = useMessage();
  const [confirm, setConfirm] = useState("");
  const [nu, setNu] = useState({ email: "", name: "", password: "", roleId: roles[0]?.id ?? 0 });

  async function call(path: string, method: string, body: Record<string, unknown>, done: string) {
    if (!confirm) return m.err("Type your own password in the box above first.");
    const r = await api(path, method, { ...body, confirmPassword: confirm });
    if (r.ok) {
      m.ok(done);
      setTimeout(() => window.location.reload(), 600);
    } else m.err(errText(r));
  }

  return (
    <>
      {m.el}
      {canManage && (
        <div className="adm-card">
          <label htmlFor="cp">Your password (needed for every change below)</label>
          <input id="cp" type="password" autoComplete="current-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
      )}
      <div className="adm-card adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last login</th>
              {canManage && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  {canManage ? (
                    <select
                      aria-label={`Role of ${u.email}`}
                      value={u.roleId}
                      onChange={(e) => call(`/api/admin/users/${u.id}`, "PATCH", { roleId: Number(e.target.value) }, "Role changed.")}
                    >
                      {roles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    u.roleName
                  )}
                </td>
                <td>{u.disabled ? <span className="adm-badge gray">disabled</span> : <span className="adm-badge">active</span>}</td>
                <td>{u.lastLoginAt ? <When iso={u.lastLoginAt} /> : "Never"}</td>
                {canManage && (
                  <td>
                    <div className="adm-row" style={{ marginTop: 0 }}>
                      <button
                        className="sec"
                        disabled={u.id === meId && !u.disabled}
                        onClick={() => call(`/api/admin/users/${u.id}`, "PATCH", { disabled: !u.disabled }, u.disabled ? "User enabled." : "User disabled.")}
                      >
                        {u.disabled ? "Enable" : "Disable"}
                      </button>
                      <button
                        className="sec"
                        onClick={() => {
                          const p = prompt(`New password for ${u.email} (12+ characters):`);
                          if (p) call(`/api/admin/users/${u.id}`, "PATCH", { password: p }, "Password reset. The user is signed out everywhere.");
                        }}
                      >
                        Reset password
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {canManage && (
        <div className="adm-card">
          <h2 style={{ marginTop: 0 }}>Add user</h2>
          <label htmlFor="n-name">Name</label>
          <input id="n-name" type="text" value={nu.name} onChange={(e) => setNu({ ...nu, name: e.target.value })} />
          <label htmlFor="n-email">Email</label>
          <input id="n-email" type="email" value={nu.email} onChange={(e) => setNu({ ...nu, email: e.target.value })} />
          <label htmlFor="n-pass">Password (12+ characters)</label>
          <input id="n-pass" type="password" autoComplete="new-password" value={nu.password} onChange={(e) => setNu({ ...nu, password: e.target.value })} />
          <label htmlFor="n-role">Role</label>
          <select id="n-role" value={nu.roleId} onChange={(e) => setNu({ ...nu, roleId: Number(e.target.value) })}>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
          <div className="adm-row">
            <button onClick={() => call("/api/admin/users", "POST", nu, "User created.")}>Create user</button>
          </div>
        </div>
      )}
    </>
  );
}
