"use client";

import { useState } from "react";
import { errText, useAdmin, useApi, useMessage } from "./client";
import { SETTING_KEYS, SETTING_LABELS, type SettingKey, type Settings } from "@/lib/cms/site-content";

type Loaded = { values: Settings; defaults: Settings; custom: SettingKey[] };

export function SiteSettingsEditor({ initial }: { initial: Loaded }) {
  const api = useApi();
  const m = useMessage();
  const { permissions } = useAdmin();
  const canEdit = permissions.includes("settings.manage");
  const [data, setData] = useState(initial);
  const [f, setF] = useState<Settings>(initial.values);
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    const r = await api<Loaded>("/api/admin/settings", "PUT", f);
    setBusy(false);
    if (r.ok) {
      setData(r.data);
      m.ok("Saved. The site shows it now.");
    } else m.err(`Not saved. ${errText(r)} Check the fields and try again.`);
  }

  async function reset() {
    if (!confirm("Go back to the built-in values?")) return;
    setBusy(true);
    const r = await api<Loaded>("/api/admin/settings", "DELETE");
    setBusy(false);
    if (r.ok) {
      setData(r.data);
      setF(r.data.values);
      m.ok("Back to the built-in values.");
    } else m.err(errText(r));
  }

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Site settings</h1>
          <p>Contact details and links used across the whole website. Changes go live as soon as you save.</p>
        </div>
      </div>
      {m.el}
      <div className="adm-card">
        {SETTING_KEYS.map((k) => (
          <div key={k}>
            <label htmlFor={`set-${k}`}>{SETTING_LABELS[k].label}</label>
            {SETTING_LABELS[k].textarea ? (
              <textarea id={`set-${k}`} value={f[k]} disabled={!canEdit} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
            ) : (
              <input id={`set-${k}`} value={f[k]} disabled={!canEdit} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
            )}
            {SETTING_LABELS[k].help && <small>{SETTING_LABELS[k].help}</small>}
          </div>
        ))}
        {canEdit && (
          <div className="adm-row">
            <button disabled={busy} onClick={save}>
              Save settings
            </button>
            <button type="button" className="sec" disabled={busy || !data.custom.length} onClick={reset}>
              Go back to the built-in values
            </button>
          </div>
        )}
      </div>
    </>
  );
}
