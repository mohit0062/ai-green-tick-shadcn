"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView, useStepper } from "./hooks";
import "./motion.css";

// Canvas coordinate space: 900 × 400 (nodes are positioned in % of it).
const W = 900;
const H = 400;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const ROUTES = [
  { y: 70, kind: "AI answer", icon: "fa-solid fa-sparkles", tone: "bg-[#f1edff] text-[#7c3aed]", title: "Ask for order number", text: "Share live order status" },
  { y: 205, kind: "Message", icon: "fa-solid fa-images", tone: "bg-[#eaf3ff] text-[#2563eb]", title: "Send product catalogue", text: "Prices, sizes & photos" },
  { y: 340, kind: "Handover", icon: "fa-solid fa-headset", tone: "bg-[#fff4e5] text-[#f97316]", title: "Assign to Support team", text: "Opens in the shared inbox" },
];
const BUTTONS = ["Track my order", "See prices", "Talk to the team"];

const TM = "M210 205 C255 205 255 205 300 205";
const MB = (y: number) => `M535 205 C595 205 590 ${y} 650 ${y}`;

/**
 * Flow Builder canvas that assembles itself: trigger → message with buttons → three branches,
 * then a pulse runs down each route in turn.
 */
export function FlowBuilder({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const step = useStepper(7, inView, 900, 2400);
  const route = step >= 5 ? step - 5 : -1; // 0,1,2 then hold on 2

  return (
    <div ref={ref} className={cn("overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-40px_rgb(0_61_31/0.45)]", className)}>
      <div className="flex items-center gap-2 border-b border-line bg-[#f7f8f6] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs font-medium text-subtle">Flow Builder · Order help bot</span>
        <span className="ml-auto rounded-full bg-[#ecfdf5] px-2.5 py-0.5 text-[11px] font-semibold text-brand">● Published</span>
      </div>
      <div className="overflow-x-auto">
        <div
          className="relative min-w-[720px] bg-[radial-gradient(rgb(15_23_42/0.08)_1px,transparent_1px)] bg-[size:20px_20px]"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            <path d={TM} pathLength={1} fill="none" stroke="#10b981" strokeWidth={2.5} className={cn("gtm-path", step >= 1 && "is-on")} />
            {ROUTES.map((r, i) => (
              <path key={i} d={MB(r.y)} pathLength={1} fill="none" stroke="#94a3b8" strokeWidth={2} className={cn("gtm-path", step >= 3 && "is-on")} />
            ))}
            {route >= 0 && (
              <>
                <path d={TM} pathLength={1} fill="none" stroke="#34d399" strokeWidth={5} strokeLinecap="round" className="gtm-run" />
                <path key={route} d={MB(ROUTES[route].y)} pathLength={1} fill="none" stroke="#34d399" strokeWidth={5} strokeLinecap="round" className="gtm-run" />
              </>
            )}
          </svg>

          {/* trigger */}
          <Node x={20} y={165} w={190} on className="border-[#10b981]">
            <Kind icon="fa-solid fa-bolt" tone="bg-[#ecfdf5] text-brand">Trigger</Kind>
            <p className="!m-0 mt-1.5 !text-[13px] font-bold text-heading">Customer sends “Hi”</p>
          </Node>

          {/* message with buttons */}
          <Node x={300} y={118} w={235} on={step >= 2}>
            <Kind icon="fa-brands fa-whatsapp" tone="bg-[#ecfdf5] text-brand">Message</Kind>
            <p className="!m-0 mt-1.5 !text-[13px] leading-snug text-heading">Hi! 👋 How can we help you today?</p>
            <div className="mt-2 flex flex-col gap-1">
              {BUTTONS.map((b, i) => (
                <span
                  key={b}
                  className={cn(
                    "rounded-md border px-2 py-1 text-center text-[11.5px] font-semibold transition-colors duration-300",
                    route === i ? "border-[#10b981] bg-[#ecfdf5] text-brand" : "border-line text-teal",
                  )}
                >
                  {b}
                </span>
              ))}
            </div>
          </Node>

          {ROUTES.map((r, i) => (
            <Node key={r.title} x={650} y={r.y - 40} w={230} on={step >= 4} delay={i * 120} active={route === i}>
              <Kind icon={r.icon} tone={r.tone}>
                {r.kind}
              </Kind>
              <p className="!m-0 mt-1.5 !text-[13px] font-bold text-heading">{r.title}</p>
              <p className="!m-0 !text-[11.5px] text-subtle">{r.text}</p>
            </Node>
          ))}
        </div>
      </div>
    </div>
  );
}

function Node({
  x,
  y,
  w,
  on,
  delay = 0,
  active,
  className,
  children,
}: {
  x: number;
  y: number;
  w: number;
  on: boolean;
  delay?: number;
  active?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  if (!on) return null;
  return (
    <div
      className={cn(
        "gtm-pop absolute rounded-xl border bg-white px-3 py-2.5 shadow-[0_10px_24px_-14px_rgb(15_23_42/0.35)] transition-[border-color,box-shadow] duration-300",
        active ? "border-[#10b981] shadow-[0_0_0_4px_rgb(16_185_129/0.15)]" : "border-line",
        className,
      )}
      style={{ left: pct(x, W), top: pct(y, H), width: pct(w, W), animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Kind({ icon, tone, children }: { icon: string; tone: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] text-subtle uppercase">
      <span className={cn("flex size-5 items-center justify-center rounded-md text-[10px]", tone)}>
        <i className={icon} aria-hidden />
      </span>
      {children}
    </span>
  );
}
