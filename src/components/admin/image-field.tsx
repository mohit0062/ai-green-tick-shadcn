"use client";

import { useState } from "react";
import { ImageIcon, XIcon } from "lucide-react";
import { MediaPicker } from "./media-picker";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import "./media.css";

/**
 * Image field: a text input (so a path or https:// URL can still be typed), a preview, and a picker.
 * The value is a plain path string: /media/<id>.<ext>, /assets/... or https://.
 */
export function ImageField({ id, label, value, onChange, help }: { id: string; label: string; value: string; onChange: (v: string) => void; help?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" onClick={() => setOpen(true)}>
          <ImageIcon data-icon="inline-start" />
          Choose a picture
        </Button>
        {value && (
          <Button type="button" variant="ghost" onClick={() => onChange("")}>
            <XIcon data-icon="inline-start" />
            Remove picture
          </Button>
        )}
      </div>
      {/^(\/|https:\/\/)/.test(value) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="max-h-24 w-fit max-w-40 rounded-md border bg-muted object-contain" />
      )}
      {help && <FieldDescription>{help}</FieldDescription>}
      {open && (
        <MediaPicker
          onClose={() => setOpen(false)}
          onPick={(p) => {
            onChange(p);
            setOpen(false);
          }}
        />
      )}
    </Field>
  );
}
