"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ───────── colour maths ───────── */
const hexToRgb = (hex: string) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
};
const lum = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const toHsl = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    l = (max + min) / 2;
  let h = 0,
    s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h =
      max === r
        ? (g - b) / d + (g < b ? 6 : 0)
        : max === g
          ? (b - r) / d + 2
          : (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)}° ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};
const toCmyk = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return "0 0 0 100";
  return [r, g, b]
    .map((v) => Math.round(((1 - v - k) / (1 - k)) * 100))
    .concat(Math.round(k * 100))
    .join(" ");
};
const textOn = (hex: string) =>
  contrast(hex, "#ffffff") >= contrast(hex, "#0f172a") ? "#ffffff" : "#0f172a";

function useCopy() {
  const [copied, setCopied] = React.useState<string | null>(null);
  const copy = (v: string) => {
    navigator.clipboard?.writeText(v);
    setCopied(v);
    window.setTimeout(() => setCopied(null), 1200);
  };
  return { copied, copy };
}

/* ───────── hero swatch with all formats ───────── */
export function BrandColor({
  name,
  hex,
  role,
  token,
  fg: fgProp,
}: {
  name: string;
  hex: string;
  role: string;
  token: string;
  fg?: string;
}) {
  const { copied, copy } = useCopy();
  const fg = fgProp ?? textOn(hex);
  const rows = [
    ["HEX", hex.toUpperCase()],
    ["RGB", hexToRgb(hex).join(", ")],
    ["HSL", toHsl(hex)],
    ["CMYK", toCmyk(hex)],
    ["Token", token],
  ];
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      <div
        className="flex h-44 flex-col justify-between p-6"
        style={{ background: hex, color: fg }}
      >
        <span className="font-heading text-xs font-semibold tracking-[0.14em] uppercase opacity-80">
          {role}
        </span>
        <span className="font-heading text-3xl font-semibold tracking-[-0.02em]">
          {name}
        </span>
      </div>
      <dl className="!m-0 grid grid-cols-1 divide-y divide-line text-sm">
        {rows.map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => copy(v)}
            className="flex w-full items-center justify-between gap-3 bg-white px-6 py-2.5 text-left hover:bg-soft"
          >
            <dt className="text-xs font-semibold tracking-wider text-subtle uppercase">
              {k}
            </dt>
            <dd className="!m-0 font-mono text-[13px] text-heading">
              {copied === v ? "Copied ✓" : v}
            </dd>
          </button>
        ))}
      </dl>
    </div>
  );
}

/* ───────── tint/shade scale ───────── */
export function Scale({
  name,
  steps,
  base,
}: {
  name: string;
  steps: [string, string][];
  base?: string;
}) {
  const { copied, copy } = useCopy();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <p className="!m-0 font-heading text-lg font-semibold text-heading">
          {name}
        </p>
        <p className="!m-0 text-xs text-subtle">Click any step to copy</p>
      </div>
      <div className="grid grid-cols-6 overflow-hidden rounded-2xl border border-line sm:grid-cols-11">
        {steps.map(([step, hex]) => {
          const fg = textOn(hex);
          return (
            <button
              key={step}
              type="button"
              onClick={() => copy(hex)}
              className={cn(
                "relative flex h-24 flex-col justify-between p-2.5 text-left transition-transform hover:z-10 hover:scale-105 sm:h-28",
                base === step && "ring-2 ring-heading ring-inset",
              )}
              style={{ background: hex, color: fg }}
              title={hex}
            >
              <span className="text-xs font-semibold">{step}</span>
              <span className="font-mono text-[10px] opacity-80">
                {copied === hex ? "✓" : hex.replace("#", "").toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── accessibility pairs ───────── */
export function ContrastPairs({
  pairs,
}: {
  pairs: { fg: string; bg: string; label: string }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {pairs.map((p) => {
        const r = contrast(p.fg, p.bg);
        const grade =
          r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "Fail";
        const ok = r >= 4.5;
        return (
          <div
            key={p.label}
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
          >
            <div
              className="flex h-28 flex-col justify-center gap-1 px-5"
              style={{ background: p.bg, color: p.fg }}
            >
              <span className="font-heading text-2xl font-semibold">
                Aa Text
              </span>
              <span className="text-xs opacity-90">The quick brown fox</span>
            </div>
            <div className="flex items-center justify-between gap-2 px-5 py-3">
              <span className="text-xs text-body">{p.label}</span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-xs text-heading">
                  {r.toFixed(1)}:1
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold",
                    ok
                      ? "bg-accent text-teal"
                      : grade === "AA Large"
                        ? "bg-[#fff4e5] text-[#c2410c]"
                        : "bg-[#fef2f2] text-[#dc2626]",
                  )}
                >
                  {grade}
                </span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────── small copyable chip (semantic, gradients) ───────── */
export function Chip({
  name,
  hex,
  note,
}: {
  name: string;
  hex: string;
  note: string;
}) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      className="flex w-full items-center gap-4 rounded-2xl border border-line bg-white p-3 text-left hover:border-brand/40"
    >
      <span
        className="size-14 shrink-0 rounded-xl"
        style={{ background: hex }}
      />
      <span className="flex min-w-0 flex-col">
        <span className="font-heading text-[15px] font-semibold text-heading">
          {name}
        </span>
        <span className="font-mono text-xs text-teal">
          {copied === hex ? "Copied ✓" : hex.toUpperCase()}
        </span>
        <span className="truncate text-xs text-body">{note}</span>
      </span>
    </button>
  );
}

export function GradientCard({
  name,
  css,
  note,
}: {
  name: string;
  css: string;
  note: string;
}) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(css)}
      className="flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-0 text-left hover:border-brand/40"
    >
      <span className="h-28 w-full" style={{ background: css }} />
      <span className="flex flex-col gap-1 p-4">
        <span className="font-heading text-[15px] font-semibold text-heading">
          {name}
        </span>
        <span className="font-mono text-[11px] break-all text-teal">
          {copied === css ? "Copied ✓" : css}
        </span>
        <span className="text-xs text-body">{note}</span>
      </span>
    </button>
  );
}

/* ───────── font weight + live tester ───────── */
export function TypeTester() {
  const [text, setText] = React.useState(
    "Turn every WhatsApp chat into a sale",
  );
  const [size, setSize] = React.useState(48);
  const [font, setFont] = React.useState<"heading" | "sans">("heading");
  const [weight, setWeight] = React.useState(700);
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-soft px-5 py-4 text-sm">
        <div className="flex overflow-hidden rounded-lg border border-line bg-white">
          {(["heading", "sans"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFont(f)}
              className={cn(
                "px-3 py-1.5 font-semibold",
                font === f ? "bg-brand text-white" : "text-heading",
              )}
            >
              {f === "heading" ? "Sora" : "Inter"}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-body">
          Size
          <input
            type="range"
            min={14}
            max={120}
            value={size}
            onChange={(e) => setSize(+e.target.value)}
            className="accent-[#059669]"
          />
          <span className="w-12 font-mono text-heading">{size}px</span>
        </label>
        <label className="flex items-center gap-2 text-body">
          Weight
          <select
            value={weight}
            onChange={(e) => setWeight(+e.target.value)}
            className="rounded-md border border-line bg-white px-2 py-1 text-heading"
          >
            {[400, 500, 600, 700, 800].map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </label>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        className={cn(
          "w-full resize-none border-0 bg-white px-6 py-8 leading-[1.1] tracking-[-0.02em] text-heading outline-none",
          font === "heading" ? "font-heading" : "font-sans",
        )}
        style={{ fontSize: size, fontWeight: weight }}
        aria-label="Type tester"
      />
    </div>
  );
}
