"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string; disabled?: boolean };

/**
 * Re-creates the jQuery Nice Select plugin's markup and behaviour
 * (`div.nice-select > span.current + ul.list > li.option`) so the original
 * nice-select.css styles it; a hidden native <select> keeps the form value.
 */
export function NiceSelect({
  id,
  name,
  options,
  defaultValue,
  required,
  className,
}: {
  id?: string;
  name?: string;
  options: Option[];
  defaultValue?: string;
  required?: boolean;
  className?: string;
}) {
  const [value, setValue] = React.useState(defaultValue ?? options[0]?.value);
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  React.useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  return (
    <>
      <select
        id={id}
        name={name}
        required={required}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        hidden
        aria-hidden
        tabIndex={-1}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <div
        ref={ref}
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        tabIndex={0}
        className={cn("nice-select", className, open && "open")}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          } else if (e.key === "Escape") setOpen(false);
        }}
      >
        <span className="current">{current?.label}</span>
        <ul className="list" role="listbox">
          {options.map((o) => (
            <li
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              data-value={o.value}
              className={cn("option", o.value === value && "selected focus", o.disabled && "disabled")}
              onClick={(e) => {
                if (o.disabled) e.stopPropagation();
                else setValue(o.value);
              }}
            >
              {o.label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
