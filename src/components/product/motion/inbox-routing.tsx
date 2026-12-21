"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView, useStepper } from "./hooks";
import "./motion.css";

const AGENTS = [
  { name: "Priya", role: "Sales", color: "bg-[#f59e0b]" },
  { name: "Rahul", role: "Support", color: "bg-[#6366f1]" },
  { name: "Aisha", role: "Orders", color: "bg-[#ec4899]" },
];

const CHATS = [
  { name: "Karan Mehta", msg: "Is the 55-inch TV in stock?", agent: 0, label: "Sales" },
  { name: "Sneha Rao", msg: "My order hasn’t arrived yet", agent: 1, label: "Support" },
  { name: "Arjun Patel", msg: "Can I change my delivery address?", agent: 2, label: "Order" },
  { name: "Meera Iyer", msg: "Do you offer EMI on laptops?", agent: 0, label: "Sales" },
];

const N = CHATS.length;
// 0..N-1 arrive · N..2N-1 assigned · 2N, 2N+1 resolved
const TOTAL = 2 * N + 2;

/**
 * Shared inbox, live: enquiries land one by one, get routed to the right teammate,
 * and are resolved — the core idea of the product in ~12 seconds.
 */
export function InboxRouting({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const step = useStepper(TOTAL, inView, 1000, 3000);
  const arrived = (i: number) => step >= i;
  const assigned = (i: number) => step >= N + i;
  const resolved = (i: number) => i < 2 && step >= 2 * N + i;
  const open = (a: number) => CHATS.filter((c, i) => c.agent === a && assigned(i) && !resolved(i)).length;
  const done = CHATS.filter((_, i) => resolved(i)).length;
  const unassigned = CHATS.filter((_, i) => arrived(i) && !assigned(i)).length;
  const order = CHATS.map((_, i) => i)
    .filter(arrived)
    .reverse();

  return (
    <div ref={ref} className={cn("overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-40px_rgb(0_61_31/0.45)]", className)}>
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-[#f7f8f6] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs font-medium text-subtle">app.aigreentick.com/inbox</span>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-brand">
          <span className="size-1.5 animate-pulse rounded-full bg-[#10b981]" /> Live
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-[1.45fr_1fr]">
        {/* conversations */}
        <div className="border-line p-4 md:border-r md:p-5">
          <div className="mb-3 flex items-center gap-2 text-[13px]">
            {["All", "Mine", "Unassigned"].map((t, i) => (
              <span key={t} className={cn("rounded-full px-3 py-1 font-semibold", i === 0 ? "bg-brand text-white" : "bg-[#f1f5f2] text-body")}>
                {t}
                {t === "Unassigned" && unassigned > 0 && (
                  <span key={unassigned} className="gtm-pop ml-1.5 inline-flex size-4 items-center justify-center rounded-full bg-[#e11d48] text-[10px] text-white">
                    {unassigned}
                  </span>
                )}
              </span>
            ))}
          </div>
          <ul className="!m-0 flex h-[300px] flex-col gap-2 !p-0">
            {order.map((i) => {
              const c = CHATS[i];
              const a = AGENTS[c.agent];
              return (
                <li
                  key={i}
                  className={cn(
                    "gtm-slide-down flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition-colors duration-500",
                    resolved(i) ? "border-line bg-[#f8faf9] opacity-60" : assigned(i) ? "border-line bg-white" : "border-[#10b981]/40 bg-[#ecfdf5]",
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e2e8f0] font-heading text-sm font-bold text-heading">
                    {c.name[0]}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="flex items-center gap-2 text-[13px] font-bold text-heading">
                      {c.name}
                      <span className="rounded bg-[#f1f5f2] px-1.5 py-px text-[10px] font-semibold text-body">{c.label}</span>
                    </span>
                    <span className="truncate text-[12.5px] text-body">{c.msg}</span>
                  </span>
                  {resolved(i) ? (
                    <span key="r" className="gtm-pop flex items-center gap-1 text-[11px] font-semibold text-brand">
                      <i className="fa-solid fa-circle-check" aria-hidden /> Resolved
                    </span>
                  ) : assigned(i) ? (
                    <span key="a" className="gtm-pop flex items-center gap-1.5 rounded-full bg-[#f1f5f2] py-0.5 pr-2.5 pl-0.5 text-[11px] font-semibold text-heading">
                      <span className={cn("flex size-5 items-center justify-center rounded-full text-[10px] text-white", a.color)}>{a.name[0]}</span>
                      {a.name}
                    </span>
                  ) : (
                    <span key="n" className="rounded-full bg-[#10b981] px-2 py-0.5 text-[10px] font-bold text-white">NEW</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* team */}
        <div className="flex flex-col gap-2.5 bg-[#fbfcfb] p-4 md:p-5">
          <p className="!m-0 mb-1 text-[11px] font-bold tracking-[0.14em] text-subtle uppercase">Your team</p>
          {AGENTS.map((a, k) => {
            const n = CHATS.filter((c) => c.agent === k).length; // chats routed to this teammate (never 0)
            return (
              <div key={a.name} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5">
                <span className={cn("flex size-9 items-center justify-center rounded-full font-heading text-sm font-bold text-white", a.color, open(k) > 0 && "gtm-ring")}>
                  {a.name[0]}
                </span>
                <span className="flex flex-1 flex-col leading-tight">
                  <span className="text-[13px] font-bold text-heading">{a.name}</span>
                  <span className="text-[11.5px] text-subtle">{a.role}</span>
                </span>
                <span key={n} className="gtm-pop text-right text-[11.5px] text-body">
                  <b className="font-heading text-base text-heading">{n}</b> chats
                </span>
              </div>
            );
          })}
          <div className="mt-auto flex items-center justify-between rounded-2xl bg-[linear-gradient(135deg,#047857,#005c2b)] px-4 py-3 text-white">
            <span className="text-[12.5px] text-white/80">Resolved today</span>
            <span className="font-heading text-xl font-bold">{Math.max(done, 2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
