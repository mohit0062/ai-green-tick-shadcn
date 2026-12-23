"use client";

/**
 * Image field stub: a text input plus a preview. Value is a plain path string
 * (/assets/..., /media/<id>.<ext> or https://). Part C replaces this file with the media picker.
 */
export function ImageField({ id, label, value, onChange, help }: { id: string; label: string; value: string; onChange: (v: string) => void; help?: string }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} />
      {/^(\/|https:\/\/)/.test(value) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" style={{ display: "block", maxWidth: 160, maxHeight: 100, marginTop: 6, borderRadius: 6 }} />
      )}
      {help && <small style={{ color: "#6b7280" }}>{help}</small>}
    </div>
  );
}
