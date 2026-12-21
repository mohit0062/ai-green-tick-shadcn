"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView, useStepper } from "./hooks";
import "./motion.css";

export type SetupStep = { icon: string; title: string; text: string };

/** Onboarding steps that complete one after another along a filling progress track. */
export function SetupProgress({ steps, doneLabel, className }: { steps: SetupStep[]; doneLabel: string; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const n = steps.length;
  const step = useStepper(n, inView, 1300, 3400); // 0..n (n = all done)
  const fill = n > 1 ? Math.min(step, n - 1) / (n - 1) : 1;

  return (
    <div ref={ref} className={cn("flex flex-col items-center gap-10", className)}>
      <ol className="relative !m-0 grid w-full grid-cols-1 gap-8 !p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {/* track (desktop) */}
        <span aria-hidden className="absolute top-9 right-[12.5%] left-[12.5%] hidden h-1 rounded-full bg-[#e2e8f0] lg:block">
          <span className="block h-full rounded-full bg-[linear-gradient(90deg,#10b981,#047857)] transition-[width] duration-700 ease-out" style={{ width: `${fill * 100}%` }} />
        </span>
        {steps.map((s, i) => {
          const done = step > i;
          const current = step === i;
          return (
            <li key={s.title} className="relative flex flex-col items-center gap-3 text-center">
              <span
                className={cn(
                  "relative flex size-[72px] items-center justify-center rounded-2xl border text-2xl transition-all duration-500",
                  done ? "border-transparent bg-brand text-white shadow-[0_14px_30px_-12px_rgb(5_150_105/0.7)]" : current ? "gtm-ring border-[#10b981] bg-white text-teal" : "border-line bg-white text-[#94a3b8]",
                )}
              >
                <i key={done ? "d" : "i"} className={cn("gtm-pop", done ? "fa-solid fa-check" : s.icon)} aria-hidden />
                <span
                  className={cn(
                    "absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full font-heading text-xs font-bold ring-4 ring-white transition-colors duration-500",
                    done || current ? "bg-brand text-white" : "bg-[#e2e8f0] text-body",
                  )}
                >
                  {i + 1}
                </span>
              </span>
              <h3 className={cn("!m-0 mt-2 font-heading text-lg leading-snug font-bold transition-colors duration-500", done || current ? "text-heading" : "text-body")}>{s.title}</h3>
              <p className="!m-0 max-w-[280px] text-[15px] leading-relaxed text-body">{s.text}</p>
            </li>
          );
        })}
      </ol>
      <div className="flex h-12 items-center">
        {step >= n && (
          <span className="gtm-pop flex items-center gap-3 rounded-full bg-[linear-gradient(135deg,#047857,#005c2b)] py-2 pr-5 pl-2 text-[15px] font-semibold text-white shadow-[0_20px_40px_-18px_rgb(0_61_31/0.7)]">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#25d366] text-white">
              <i className="fa-brands fa-whatsapp" aria-hidden />
            </span>
            {doneLabel}
          </span>
        )}
      </div>
    </div>
  );
}
