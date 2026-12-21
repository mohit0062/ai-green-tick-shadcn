"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView, useStepper } from "./hooks";
import "./motion.css";

const W = 900;
const H = 420;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const PEOPLE = [
  { name: "Ananya", seg: "Bought kurtas", color: "bg-[#f59e0b]" },
  { name: "Rohit", seg: "Browsed sale", color: "bg-[#6366f1]", reply: "Shop now 🛍️" },
  { name: "Fatima", seg: "Repeat buyer", color: "bg-[#ec4899]" },
  { name: "Vikram", seg: "Asked about sizes", color: "bg-[#0ea5e9]", reply: "Is it there in size M?" },
  { name: "Neha", seg: "Bought kurtas", color: "bg-[#14b8a6]", unread: true },
];
const ROW_H = 64;
const rowY = (i: number) => 22 + i * 80;
const path = (i: number) => `M318 210 C450 210 460 ${rowY(i) + ROW_H / 2} 585 ${rowY(i) + ROW_H / 2}`;

/** One campaign → opted-in customers: sent ✓ → delivered ✓✓ → read (blue) → replies become conversations. */
export function BroadcastFan({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const step = useStepper(5, inView, 1250, 3200);
  const n = PEOPLE.length;
  const stats = [
    // Counters always show real numbers (never 0); the animation below still plays step by step.
    ["Sent", n],
    ["Delivered", n],
    ["Read", n - 1],
    ["Replies", 2],
  ] as const;

  return (
    <div ref={ref} className={cn("overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-40px_rgb(0_61_31/0.45)]", className)}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line bg-[#f7f8f6] px-5 py-3">
        <span className="text-xs font-semibold text-subtle">Example campaign · Festive Sale</span>
        <div className="ml-auto flex gap-5">
          {stats.map(([l, v]) => (
            <span key={l} className="flex items-baseline gap-1.5 text-[12px] text-subtle">
              <b key={v} className="gtm-pop font-heading text-base text-heading">{v}</b>
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="relative min-w-[700px]" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            {PEOPLE.map((_, i) => (
              <path key={i} d={path(i)} pathLength={1} fill="none" stroke="#cbd5e1" strokeWidth={2} className={cn("gtm-path", step >= 1 && "is-on")} />
            ))}
            {step >= 1 &&
              step <= 2 &&
              PEOPLE.map((_, i) => (
                <path key={`r${i}`} d={path(i)} pathLength={1} fill="none" stroke="#10b981" strokeWidth={4} strokeLinecap="round" className="gtm-run" style={{ animationDelay: `${i * 120}ms` }} />
              ))}
          </svg>

          {/* campaign message */}
          <div className="absolute overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.35)]" style={{ left: pct(28, W), top: pct(95, H), width: pct(290, W) }}>
            <div className="flex h-[92px] flex-col items-center justify-center bg-[linear-gradient(135deg,#f59e0b,#e11d48)] text-white">
              <span className="text-[10px] font-semibold tracking-[0.25em]">FESTIVE SALE</span>
              <span className="font-heading text-[34px] leading-none font-bold">30% OFF</span>
            </div>
            <p className="!m-0 px-3.5 pt-2.5 text-[12.5px] leading-snug text-heading">Hi {"{{name}}"} 👋 Our festive collection is here — 30% off till Sunday.</p>
            <div className="mt-2 grid grid-cols-2 border-t border-line text-center text-[12px] font-semibold text-[#00a884]">
              <span className="py-2">Shop now</span>
              <span className="border-l border-line py-2">Remind me</span>
            </div>
          </div>

          {/* recipients */}
          {PEOPLE.map((p, i) => {
            const ticks = step >= 4 && !p.unread ? "read" : step >= 3 ? "delivered" : step >= 2 ? "sent" : null;
            return (
              <div
                key={p.name}
                className={cn(
                  "absolute flex items-center gap-2.5 rounded-2xl border bg-white px-3 shadow-[0_8px_20px_-14px_rgb(15_23_42/0.4)] transition-colors duration-500",
                  step >= 5 && p.reply ? "border-[#10b981]" : "border-line",
                )}
                style={{ left: pct(585, W), top: pct(rowY(i), H), width: pct(295, W), height: pct(ROW_H, H) }}
              >
                <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold text-white", p.color)}>{p.name[0]}</span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="text-[12.5px] font-bold text-heading">{p.name}</span>
                  {step >= 5 && p.reply ? (
                    <span className="gtm-pop truncate text-[11.5px] font-semibold text-brand">
                      <i className="fa-solid fa-reply mr-1 text-[9px]" aria-hidden />
                      {p.reply}
                    </span>
                  ) : (
                    <span className="truncate text-[11px] text-subtle">{p.seg}</span>
                  )}
                </span>
                {ticks && (
                  <i
                    key={ticks}
                    className={cn("gtm-pop fa-solid text-[12px]", ticks === "sent" ? "fa-check text-[#94a3b8]" : "fa-check-double", ticks === "delivered" && "text-[#94a3b8]", ticks === "read" && "text-[#53bdeb]")}
                    aria-label={ticks}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
