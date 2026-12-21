"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Renders a fixed-size design canvas (e.g. 1080×1350) scaled down to fit its
 * container, so templates are authored at real export size.
 */
export function ScaledFrame({
  width,
  height,
  label,
  className,
  children,
  innerRef,
  action,
}: {
  width: number;
  height: number;
  label?: string;
  className?: string;
  children: React.ReactNode;
  /** Ref to the full-size (unscaled) canvas, for PNG export. */
  innerRef?: React.Ref<HTMLDivElement>;
  /** Extra control shown in the caption row (e.g. a download button). */
  action?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(0.25);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        ref={ref}
        className="relative w-full overflow-hidden rounded-2xl border border-line bg-white shadow-card"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <div
          ref={innerRef}
          className="absolute top-0 left-0 origin-top-left"
          style={{ width, height, transform: `scale(${scale})` }}
        >
          {children}
        </div>
      </div>
      {label && (
        <figcaption className="flex items-center justify-between gap-2 text-xs text-subtle">
          <span className="flex flex-col">
            <span className="font-medium text-heading">{label}</span>
            <span>
              {width}×{height}
            </span>
          </span>
          {action}
        </figcaption>
      )}
    </figure>
  );
}

/** Colour swatch that copies its hex on click. */
export function Swatch({
  name,
  hex,
  use,
  dark,
}: {
  name: string;
  hex: string;
  use: string;
  dark?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(hex);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      }}
      className="group flex w-full flex-col items-stretch overflow-hidden rounded-2xl border border-line bg-white p-0 text-left shadow-card transition-colors hover:border-brand/40"
    >
      <span
        className="relative flex h-28 w-full items-end p-3"
        style={{ background: hex }}
      >
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold opacity-0 transition-opacity group-hover:opacity-100",
            dark ? "bg-white/15 text-white" : "bg-black/5 text-heading",
            copied && "opacity-100",
          )}
        >
          {copied ? "Copied ✓" : "Click to copy"}
        </span>
      </span>
      <span className="flex flex-col gap-0.5 p-4">
        <span className="font-heading text-[15px] font-semibold text-heading">
          {name}
        </span>
        <span className="font-mono text-xs text-teal uppercase">{hex}</span>
        <span className="mt-1 text-xs leading-relaxed text-body">{use}</span>
      </span>
    </button>
  );
}
