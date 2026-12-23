"use client";

import { useState } from "react";
import { errText, useApi, useMessage } from "@/components/admin/client";

const STATUS_LABEL: Record<string, string> = { new: "New", read: "Read", handled: "Handled", spam: "Spam" };

/** Status change and delete for one submission. Only rendered for people who hold forms.manage. */
export function FormsActions({ id, status }: { id: number; status: string }) {
  const api = useApi();
  const m = useMessage();
  const [value, setValue] = useState(status);

  async function change(next: string) {
    const r = await api(`/api/admin/forms/${id}`, "PATCH", { status: next });
    if (r.ok) {
      setValue(next);
      m.ok("Status saved.");
    } else m.err(errText(r));
  }

  async function remove() {
    if (!confirm("Delete this submission for good? This cannot be undone.")) return;
    const r = await api(`/api/admin/forms/${id}`, "DELETE");
    if (r.ok) window.location.href = "/admin/forms";
    else m.err(errText(r));
  }

  return (
    <div className="adm-card">
      {m.el}
      <label htmlFor="fs-status">Status</label>
      <select id="fs-status" value={value} onChange={(e) => change(e.target.value)}>
        {Object.entries(STATUS_LABEL).map(([k, l]) => (
          <option key={k} value={k}>
            {l}
          </option>
        ))}
      </select>
      <div className="adm-row">
        <button className="sec" onClick={remove}>
          Delete submission
        </button>
      </div>
    </div>
  );
}
