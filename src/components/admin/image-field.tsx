"use client";

import { useState } from "react";
import { ImageIcon, XIcon } from "lucide-react";
import { MediaPicker } from "./media-picker";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import "./media.css";

/**
 * Image field: a thumbnail, the picker buttons, and a text input (so a path or https:// URL can still be typed).
 * The value is a plain path string: /media/<id>.<ext>, /assets/... or https://.
 */
export function ImageField({ id, label, value, onChange, help }: { id: string; label: string; value: string; onChange: (v: string) => void; help?: string }) {
  const [open, setOpen] = useState(false);
  const showable = /^(\/|https:\/\/)/.test(value);
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex items-center gap-3 rounded-lg border bg-muted/40 p-3">
        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-background text-muted-foreground">
          {showable ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="size-full object-contain" />
          ) : (
            <ImageIcon className="size-6" aria-hidden />
          )}
        </div>
        <div className="flex min-w-0 flex-col items-start gap-2">
          <span className="text-sm text-muted-foreground">{value ? "This picture is used now." : "No picture chosen."}</span>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" className="min-h-9" onClick={() => setOpen(true)}>
              <ImageIcon data-icon="inline-start" />
              {value ? "Change picture" : "Choose a picture"}
            </Button>
            {value && (
              <Button type="button" variant="ghost" className="min-h-9" onClick={() => onChange("")}>
                <XIcon data-icon="inline-start" />
                Remove
              </Button>
            )}
          </div>
        </div>
      </div>
      <Input id={id} type="text" className="h-9" aria-label={`${label}: picture address`} placeholder="Or paste a picture address" value={value} onChange={(e) => onChange(e.target.value)} />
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
