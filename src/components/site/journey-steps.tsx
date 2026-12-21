"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { SiteImage } from "./site-image";

export type JourneyStep = {
  title: string;
  text: string;
  icon: string;
  image: string;
  alt: string;
  width?: number;
  height?: number;
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    title: "Re-engage potential buyers",
    text: "Follow up with customers who have shown interest in your products.",
    icon: "fa-light fa-magnet",
    image: "/assets/img/process/journey-01.svg",
    alt: "WhatsApp chat: back-in-stock follow-up with a discount code",
  },
  {
    title: "Promote what matters",
    text: "Share relevant offers, launches, and seasonal campaigns.",
    icon: "fa-light fa-bullhorn",
    image: "/assets/img/process/journey-02.svg",
    alt: "WhatsApp chat: festive sale broadcast with a Shop now button",
  },
  {
    title: "Keep customers informed",
    text: "Send timely updates that reduce uncertainty and improve the shopping experience.",
    icon: "fa-light fa-truck-fast",
    image: "/assets/img/process/journey-03.svg",
    alt: "WhatsApp chat: order shipped and out-for-delivery updates",
  },
  {
    title: "Encourage repeat purchases",
    text: "Stay in touch with existing customers and give them reasons to return.",
    icon: "fa-light fa-arrows-rotate",
    image: "/assets/img/process/journey-04.svg",
    alt: "WhatsApp chat: one-tap reorder confirmed",
  },
  {
    title: "Respond without unnecessary delays",
    text: "Make it easier for customers to get answers and for your team to manage conversations.",
    icon: "fa-light fa-comment-dots",
    image: "/assets/img/process/journey-05.svg",
    alt: "WhatsApp chat: instant answers about delivery and payment",
  },
];

const AUTO_ADVANCE_MS = 4000;

/** Icon colours rotate like the home "Streamlined WhatsApp Process" list. */
const ICON_TONES = [
  "text-[#d4922a]",
  "text-[#5b4fe0]",
  "text-teal",
  "text-[#e0567a]",
  "text-[#2f80ed]",
];

/** Interactive step list + matching WhatsApp illustration (same pattern as the home "Streamlined WhatsApp Process"). */
export function JourneySteps({ steps = JOURNEY_STEPS, framed = false }: { steps?: JourneyStep[]; /** Show images as app screenshots (rounded, shadow). */ framed?: boolean }) {
  const [active, setActive] = React.useState(0);
  const [cycle, setCycle] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % steps.length),
      AUTO_ADVANCE_MS,
    );
    return () => window.clearInterval(id);
  }, [cycle, steps.length]);

  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  return (
    <div className="flex flex-col gap-12">
      <div className="grid items-stretch gap-8 text-left lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-2">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Customer journey"
            className="flex flex-col gap-2"
          >
            {steps.map((s, i) => {
              const on = active === i;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  id={`journey-tab-${i}`}
                  aria-selected={on}
                  aria-controls="journey-panel"
                  onClick={() => select(i)}
                  className={cn(
                    "group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl! border! border-solid! bg-white! p-5! text-left transition-all duration-300 outline-none focus-visible:ring-3 focus-visible:ring-teal/30",
                    on
                      ? "border-[#a7f3d0]! shadow-[0_14px_30px_-12px_rgb(15_23_42/0.18)]"
                      : "border-line! hover:border-teal/30! hover:shadow-card",
                  )}
                >
                  {on && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 bg-action/20"
                    >
                      <span
                        key={cycle}
                        className="block h-full origin-left bg-teal [animation:gt-progress_var(--d)_linear_forwards]"
                        style={{ ["--d" as string]: `${AUTO_ADVANCE_MS}ms` }}
                      />
                    </span>
                  )}
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl bg-soft text-[20px] transition-colors",
                      ICON_TONES[i % ICON_TONES.length],
                      on && "bg-mint-soft",
                    )}
                  >
                    <i className={s.icon} />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-heading text-lg leading-snug font-bold tracking-[-0.01em] text-heading">
                      {String(i + 1).padStart(2, "0")}. {s.title}
                    </span>
                    <span
                      className={cn(
                        "text-[15px] leading-relaxed text-body",
                        // keep inactive cards compact so both columns stay the same height
                        !on && "line-clamp-1",
                      )}
                    >
                      {s.text}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${active}`}
          className="relative flex items-center justify-center overflow-hidden rounded-3xl border border-teal/10 bg-[linear-gradient(160deg,var(--color-mint-soft),var(--color-mint))] p-4 sm:p-6"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-action/20 blur-3xl"
          />
          <div className={cn("relative grid w-full", framed ? "max-w-none" : "max-w-[480px]")}>
            {steps.map((s, i) => (
              <SiteImage
                key={s.image}
                src={s.image}
                alt={s.alt}
                width={s.width ?? 600}
                height={s.height ?? 570}
                aria-hidden={active !== i}
                className={cn(
                  "col-start-1 row-start-1 h-auto w-full transition-all duration-500",
                framed && "rounded-xl border border-line bg-white shadow-[0_30px_60px_-25px_rgb(15_23_42/0.4)]",
                  active === i
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-3 opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
