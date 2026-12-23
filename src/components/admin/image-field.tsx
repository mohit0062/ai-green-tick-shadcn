"use client";

import { useState } from "react";
import { MediaPicker } from "./media-picker";
import "./media.css";

/**
 * Image field: a text input (so a path or https:// URL can still be typed), a preview, and a picker.
 * The value is a plain path string: /media/<id>.<ext>, /assets/... or https://.
 */
export function ImageField({ id, label, value, onChange, help }: { id: string; label: string; value: string; onChange: (v: string) => void; help?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} />
      <div className="mda-field-row">
        <button type="button" className="sec" onClick={() => setOpen(true)}>
          Choose image
        </button>
        {value && (
          <button type="button" className="sec" onClick={() => onChange("")}>
            Clear
          </button>
        )}
      </div>
      {/^(\/|https:\/\/)/.test(value) && (
        <div className="mda-field-row">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" />
        </div>
      )}
      {help && <small style={{ color: "#6b7280" }}>{help}</small>}
      {open && (
        <MediaPicker
          onClose={() => setOpen(false)}
          onPick={(p) => {
            onChange(p);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
