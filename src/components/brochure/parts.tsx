/* eslint-disable @next/next/no-img-element */
// Building blocks for the A4 brochure (794×1123px per page at 96dpi).
// Headings are <p>/<div> on purpose so site-wide h1–h6 rules never apply.
// Type: Sora (headings) · Playfair Display italic (accent words via <em>) · Inter (body).
// Colour: cream paper #FAF8F3, white cards, emerald #059669, forest #003D1F→#005C2B, mint #6EE7B7, amber accent #F5B544.
import * as React from "react";
import { cn } from "@/lib/utils";

export const LOGO = "/assets/img/logo/ai-greentick-logo.png";
export const LOGO_WHITE = "/brand-kit/logo/ai-greentick-logo-white.png";

const CHAPTERS: Record<string, [string, string]> = {
  Contents: ["", "Index"],
  "About us": ["", "Introduction"],
  "The opportunity": ["01", "The opportunity"],
  "The problem": ["02", "The problem"],
  "Before & after": ["02", "The problem"],
  "The solution": ["03", "The platform"],
  "WhatsApp Business API": ["03", "The platform"],
  "Campaigns & broadcasts": ["03", "The platform"],
  "Team inbox & CRM": ["03", "The platform"],
  "AI chatbot & flows": ["03", "The platform"],
  "Commerce, ads & analytics": ["03", "The platform"],
  "Security & trust": ["03", "The platform"],
  "How it works": ["04", "How it works"],
  Industries: ["04", "How it works"],
  "Example scenarios": ["04", "How it works"],
  "Why adopt": ["05", "Why AI GreenTick"],
  "Why AI GreenTick": ["05", "Why AI GreenTick"],
  "Getting started": ["06", "Getting started"],
  "Plans & getting started": ["06", "Getting started"],
};

export function Page({
  children,
  dark,
  n,
  section,
  className,
  bare,
}: {
  children: React.ReactNode;
  dark?: boolean;
  n?: number;
  section?: string;
  className?: string;
  bare?: boolean;
}) {
  const [ch, chName] = CHAPTERS[section ?? ""] ?? ["", section ?? ""];
  const chNum = Number(ch) || 0;
  return (
    <section
      className={cn(
        "brochure-page relative mx-auto overflow-hidden",
        dark ? "brochure-dark bg-[linear-gradient(160deg,#003d1f_0%,#005c2b_55%,#04704a_100%)] text-white" : "brochure-light bg-[#faf8f3] text-heading",
        className,
      )}
      style={{ width: 794, height: 1123 }}
    >
      {/* paper texture */}
      {!dark && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(5_150_105/0.06)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:linear-gradient(180deg,#000_0%,transparent_30%)]" />
      )}
      {dark && <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:20px_20px]" />}
      {/* big chapter watermark */}
      {!bare && ch && (
        <span
          className={cn(
            "pointer-events-none absolute -right-4 -bottom-16 font-heading text-[260px] leading-none font-bold tracking-[-0.06em]",
            dark ? "text-white/[0.04]" : "text-[#059669]/[0.05]",
          )}
        >
          {ch}
        </span>
      )}
      {!bare && (
        <>
          <div className="absolute inset-x-0 top-0 h-[5px] bg-[linear-gradient(90deg,#059669,#6ee7b7,#f5b544)]" />
          <div className="absolute top-0 right-0 left-0 z-10 flex items-center justify-between px-14 pt-8">
            <img src={dark ? LOGO_WHITE : LOGO} alt="AI GreenTick" className="h-[34px] w-auto" />
            <span className={cn("flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.18em] uppercase", dark ? "text-white/70" : "text-subtle")}>
              {ch && (
                <span className={cn("rounded-full px-2 py-0.5 font-heading tracking-normal", dark ? "bg-white/12 text-[#6ee7b7]" : "bg-[#059669] text-white")}>{ch}</span>
              )}
              {chName}
            </span>
          </div>
        </>
      )}
      <div className="absolute inset-0 px-14 pt-[90px] pb-[74px]">{children}</div>
      {!bare && (
        <div className={cn("absolute right-14 bottom-6 left-14 flex items-center gap-4 text-[9.5px]", dark ? "text-white/55" : "text-subtle")}>
          <span>AI GreenTick · Official WhatsApp Business API platform</span>
          <span className="flex flex-1 items-center gap-1">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-[3px] flex-1 rounded-full",
                  i <= chNum ? (dark ? "bg-[#6ee7b7]" : "bg-[#059669]") : dark ? "bg-white/15" : "bg-[#059669]/15",
                )}
              />
            ))}
          </span>
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-full font-heading text-[10.5px] font-semibold",
              dark ? "bg-white text-[#005c2b]" : "bg-[#003d1f] text-white",
            )}
          >
            {String(n).padStart(2, "0")}
          </span>
        </div>
      )}
    </section>
  );
}

export function Kicker({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase", dark ? "text-[#6ee7b7]" : "text-[#047857]")}>
      <span className={cn("h-px w-6", dark ? "bg-[#6ee7b7]" : "bg-[#059669]")} />
      {children}
    </span>
  );
}

/** Section title. Wrap accent words in <em> for the serif-italic highlight. */
export function Title({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p
      className={cn(
        "!m-0 font-heading text-[36px] leading-[1.08] font-semibold tracking-[-0.035em]",
        "[&_em]:font-serif [&_em]:font-medium [&_em]:tracking-[-0.01em] [&_em]:italic",
        dark ? "text-white [&_em]:text-[#6ee7b7]" : "text-[#0b1f17] [&_em]:text-[#059669]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Lead({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return <p className={cn("!m-0 text-[13.5px] leading-[1.7]", dark ? "text-white/75" : "text-[#4b5563]", className)}>{children}</p>;
}

export function Icon({ icon, tone = "emerald", size = 40 }: { icon: string; tone?: "emerald" | "red" | "amber" | "blue" | "violet" | "white"; size?: number }) {
  const t = {
    emerald: "bg-[linear-gradient(135deg,#10b981,#047857)] text-white shadow-[0_6px_14px_-6px_rgb(4_120_87/0.6)]",
    red: "bg-[linear-gradient(135deg,#fb7185,#dc2626)] text-white shadow-[0_6px_14px_-6px_rgb(220_38_38/0.55)]",
    amber: "bg-[linear-gradient(135deg,#fbbf24,#d97706)] text-white shadow-[0_6px_14px_-6px_rgb(217_119_6/0.55)]",
    blue: "bg-[linear-gradient(135deg,#60a5fa,#2563eb)] text-white",
    violet: "bg-[linear-gradient(135deg,#a78bfa,#7c3aed)] text-white",
    white: "bg-white/12 text-[#6ee7b7] ring-1 ring-white/15",
  }[tone];
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-[12px]", t)} style={{ width: size, height: size, fontSize: size * 0.4 }}>
      <i className={icon} aria-hidden />
    </span>
  );
}

/** Dashboard screenshot in a browser frame. */
export function Screen({ src, alt, className, url = "app.aigreentick.com" }: { src: string; alt: string; className?: string; url?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[16px] bg-white shadow-[0_28px_56px_-28px_rgb(0_61_31/0.55),0_0_0_1px_rgb(15_23_42/0.06)]", className)}>
      <div className="flex items-center gap-1.5 bg-[#f3f4f1] px-3 py-1.5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="mx-auto rounded-md bg-white px-2 py-px text-[8px] text-subtle ring-1 ring-black/5">
          <i className="fa-solid fa-lock mr-1 text-[6px] text-[#059669]" />
          {url}
        </span>
      </div>
      <img src={src} alt={alt} className="block w-full" />
    </div>
  );
}

export function Check({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className={cn("flex gap-2.5 text-[12.5px] leading-[1.5]", dark ? "text-white/85" : "text-[#1f2937]")}>
      <span className={cn("mt-[2px] flex size-[15px] shrink-0 items-center justify-center rounded-full text-[8px]", dark ? "bg-[#6ee7b7] text-[#003d1f]" : "bg-[#059669] text-white")}>
        <i className="fa-solid fa-check" aria-hidden />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function Stat({ value, label, dark }: { value: string; label: string; dark?: boolean }) {
  return (
    <div className="flex flex-col">
      <span className={cn("font-heading text-[32px] leading-none font-bold tracking-[-0.04em]", dark ? "text-[#6ee7b7]" : "text-[#047857]")}>{value}</span>
      <span className={cn("mt-1.5 text-[11px] leading-snug", dark ? "text-white/70" : "text-[#4b5563]")}>{label}</span>
    </div>
  );
}
