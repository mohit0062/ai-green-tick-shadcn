"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/** Shared look of every text control on the marketing site. */
export const fieldControl =
  "h-11 rounded-xl border-line bg-white px-3.5 text-sm text-heading shadow-none placeholder:text-subtle focus-visible:border-brand focus-visible:ring-brand/15 md:text-sm";

type FieldProps = { label: React.ReactNode; htmlFor?: string; required?: boolean; className?: string; children: React.ReactNode };

/** Label + control stack. */
export function Field({ label, htmlFor, required, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={htmlFor} className="font-heading text-sm font-bold text-heading">
        {label}
        {required && <span className="text-teal">*</span>}
      </Label>
      {children}
    </div>
  );
}

type TextFieldProps = Omit<React.ComponentProps<"input">, "id"> & { id: string; label: React.ReactNode; className?: string };

export function TextField({ id, label, required, className, ...props }: TextFieldProps) {
  return (
    <Field label={label} htmlFor={id} required={required} className={className}>
      <Input id={id} name={props.name ?? id} required={required} className={fieldControl} {...props} />
    </Field>
  );
}

type TextAreaFieldProps = Omit<React.ComponentProps<"textarea">, "id"> & { id: string; label: React.ReactNode; className?: string };

export function TextAreaField({ id, label, required, className, ...props }: TextAreaFieldProps) {
  return (
    <Field label={label} htmlFor={id} required={required} className={className}>
      <Textarea
        id={id}
        name={props.name ?? id}
        required={required}
        className={cn(fieldControl, "h-auto min-h-36 py-3")}
        {...props}
      />
    </Field>
  );
}

type SelectFieldProps = {
  id: string;
  name?: string;
  label: React.ReactNode;
  placeholder?: string;
  options: string[];
  required?: boolean;
  className?: string;
};

export function SelectField({ id, name, label, placeholder = "Select an option", options, required, className }: SelectFieldProps) {
  return (
    <Field label={label} htmlFor={id} required={required} className={className}>
      <Select name={name ?? id} required={required} items={options.map((o) => ({ value: o, label: o }))}>
        <SelectTrigger id={id} className={cn(fieldControl, "w-full data-[size=default]:h-12")}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

export function CheckboxField({ id, name, label, required }: { id: string; name?: string; label: React.ReactNode; required?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <Checkbox id={id} name={name ?? id} required={required} className="mt-0.5 data-checked:border-teal data-checked:bg-teal" />
      <Label htmlFor={id} className="text-sm leading-snug font-normal text-body">
        {label}
      </Label>
    </div>
  );
}

/** Success panel shown after a form is sent. */
export function FormSuccess({ title, children, onReset, resetLabel = "Send another" }: { title: string; children?: React.ReactNode; onReset?: () => void; resetLabel?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-action/15 text-3xl text-teal">
        <i className="fa-solid fa-circle-check" aria-hidden />
      </span>
      <h3 className="font-heading text-2xl font-bold text-heading">{title}</h3>
      {children && <p className="max-w-md text-body">{children}</p>}
      {onReset && (
        <button type="button" onClick={onReset} className="font-heading font-bold text-teal underline-offset-4 hover:underline">
          {resetLabel}
        </button>
      )}
    </div>
  );
}
