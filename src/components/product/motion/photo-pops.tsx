"use client";

/* eslint-disable @next/next/no-img-element */
import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView, useStepper } from "./hooks";
import "./motion.css";

export type Pop = { icon: string; title: string; body: string; tone?: "green" | "red" | "amber" | "blue" };

const TONES = {
  green: "bg-[#25d366] text-white",
  red: "bg-[#e11d48] text-white",
  amber: "bg-[#f59e0b] text-white",
  blue: "bg-[#3b82f6] text-white",
};

/** Real photo with phone-style notifications stacking up beside the person, one by one, on loop. */
export function PhotoPops({
  src,
  alt,
  pops,
  side = "right",
  className,
  ratio = "aspect-[4/5]",
}: {
  src: string;
  alt: string;
  pops: Pop[];
  side?: "left" | "right";
  className?: string;
  ratio?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const step = useStepper(pops.length, inView, 1300, 3000);
  return (
    <div ref={ref} className={cn("relative w-full overflow-hidden rounded-[28px] bg-[#e7ece9] shadow-[0_40px_80px_-40px_rgb(0_61_31/0.55)]", ratio, className)}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="!m-0 absolute inset-0 block !h-full !w-full object-cover" />
      <div aria-hidden className={cn("absolute inset-0", side === "right" ? "bg-[linear-gradient(90deg,transparent_40%,rgb(0_20_10/0.35))]" : "bg-[linear-gradient(270deg,transparent_40%,rgb(0_20_10/0.35))]")} />
      <div className={cn("absolute bottom-5 flex w-[62%] max-w-[320px] flex-col gap-2.5", side === "right" ? "right-4" : "left-4")}>
        {pops.slice(0, step).map((p, i) => (
          <div key={i} className="gtm-pop flex items-center gap-3 rounded-2xl bg-white/95 px-3 py-2.5 shadow-[0_16px_32px_-14px_rgb(0_0_0/0.5)] backdrop-blur">
            <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl text-[15px]", TONES[p.tone ?? "green"])}>
              <i className={p.icon} aria-hidden />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[13px] font-bold text-heading">{p.title}</span>
              <span className="truncate text-[12px] text-body">{p.body}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
