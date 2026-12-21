/* eslint-disable @next/next/no-img-element */
// Product Reveal carousel — 7 slides, 1080×1350.
// Realistic Gemini photos of Indian small businesses; device screens are chroma-keyed and replaced
// with real AI GreenTick / WhatsApp UI (see /carousel/screens + composite script).
import type { Metadata } from "next";
import * as React from "react";

export const metadata: Metadata = {
  title: "Carousel · Product reveal",
  robots: { index: false, follow: false },
};

const IMG = (n: number) => `/carousel/reveal/${n}.jpg`;
const LOGO_WHITE = "/brand-kit/logo/ai-greentick-logo-white.png";
const TOTAL = 7;
const em = "font-serif font-medium italic tracking-[-0.01em]";

function Slide({ n, img, shade, children, className = "" }: { n: number; img?: number; shade?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`story-slide relative shrink-0 overflow-hidden bg-[#00180c] ${className}`} style={{ width: 1080, height: 1350 }}>
      {img && <img src={IMG(img)} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {shade && <div className="absolute inset-0" style={{ background: shade }} />}
      <div className="absolute inset-x-0 bottom-0 h-[200px] bg-[linear-gradient(180deg,transparent,rgb(0_0_0/0.55))]" />
      {children}
      <div className="absolute right-[72px] bottom-[54px] left-[72px] z-30 flex items-center justify-between text-white">
        <img src={LOGO_WHITE} alt="AI GreenTick" style={{ height: 60 }} />
        <div className="flex gap-2">
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className={`h-[7px] rounded-full ${i === n - 1 ? "w-[40px] bg-[#34d399]" : "w-[7px] bg-white/45"}`} />
          ))}
        </div>
        <span className="font-heading text-[22px] font-semibold">{n < TOTAL ? "Swipe →" : "aigreentick.com"}</span>
      </div>
    </section>
  );
}

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`!m-0 flex items-center gap-3 text-[21px] font-bold tracking-[0.22em] uppercase ${light ? "text-[#047857]" : "text-[#6ee7b7]"}`}>
      <span className={`h-[2px] w-10 ${light ? "bg-[#059669]" : "bg-[#6ee7b7]"}`} />
      {children}
    </p>
  );
}

function Head({ children, light, size = 92, className = "" }: { children: React.ReactNode; light?: boolean; size?: number; className?: string }) {
  return (
    <p
      className={`!m-0 font-heading leading-[1.0] font-bold tracking-[-0.05em] ${light ? "text-[#0b1f17]" : "text-white"} ${className}`}
      style={{ fontSize: size, textShadow: light ? "0 2px 24px rgb(255 255 255 / .6)" : "0 6px 30px rgb(0 0 0 / .45)" }}
    >
      {children}
    </p>
  );
}

function Sub({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`!m-0 mt-5 max-w-[860px] text-[29px] leading-[1.45] font-medium ${light ? "text-[#1f2937]" : "text-white/85"}`}>{children}</p>;
}

const TOP = "absolute top-[100px] right-[72px] left-[72px] z-20";
const LIGHT_TOP = (to: number) => `linear-gradient(180deg, rgb(250 248 243/.95) 0%, rgb(250 248 243/.8) ${to - 14}%, transparent ${to}%)`;
const DARK_BOTTOM = (from: number) => `linear-gradient(180deg, transparent ${from}%, rgb(0 20 10/.8) ${from + 14}%, rgb(0 20 10/.95) 100%)`;

export default function RevealCarousel() {
  return (
    <div className="flex flex-col items-center gap-10 bg-[#e2e8f0] py-10">
      <style>{`.story-slide{box-shadow:0 30px 60px -30px rgb(15 23 42/.4)}`}</style>

      {/* 01 — REVEAL */}
      <Slide n={1} img={1} shade={LIGHT_TOP(38)}>
        <div className={TOP}>
          <Eyebrow light>Introducing AI GreenTick</Eyebrow>
          <Head light size={90} className="mt-7">
            Meet the <span className={`${em} text-[#047857]`}>smarter way</span> to handle business communication.
          </Head>
        </div>
      </Slide>

      {/* 02 — PROBLEM */}
      <Slide n={2} img={2} shade={`${LIGHT_TOP(34)}, ${DARK_BOTTOM(58)}`}>
        <div className={TOP}>
          <Eyebrow light>The problem</Eyebrow>
          <p className="!m-0 mt-6 flex flex-wrap gap-x-5 gap-y-1 font-heading text-[62px] leading-[1.08] font-bold tracking-[-0.045em] text-[#0b1f17]">
            {["Customer messages.", "Inquiries.", "Follow-ups.", "Promotional campaigns."].map((t, i) => (
              <span key={t} className={i === 3 ? "text-[#b91c1c]" : ""}>
                {t}
              </span>
            ))}
          </p>
        </div>
        <div className="absolute right-[72px] bottom-[140px] left-[72px] z-20">
          <Head size={58} className="!leading-[1.08]">
            Running a business shouldn’t mean managing every conversation <span className={`${em} text-[#6ee7b7]`}>manually.</span>
          </Head>
        </div>
      </Slide>

      {/* 03 — AI */}
      <Slide n={3} img={3} shade={LIGHT_TOP(36)}>
        <div className={TOP}>
          <Eyebrow light>01 · Artificial intelligence</Eyebrow>
          <Head light size={88} className="mt-7">
            Meet <span className={`${em} text-[#047857]`}>AI-powered</span> communication.
          </Head>
          <Sub light>Make customer conversations smarter with AI.</Sub>
        </div>
        <div className="absolute top-[930px] right-[60px] z-20 flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-[0_20px_40px_-15px_rgb(0_0_0/0.5)]">
          <span className="flex size-10 items-center justify-center rounded-full bg-[#8b5cf6] text-[20px] text-white">✨</span>
          <span className="text-[22px] font-semibold text-[#0b1f17]">AI is replying to customers</span>
        </div>
      </Slide>

      {/* 04 — AUTOMATION */}
      <Slide n={4} img={4} shade={LIGHT_TOP(40)}>
        <div className={TOP}>
          <Eyebrow light>02 · Automation</Eyebrow>
          <Head light size={86} className="mt-7">
            Let automation do the <span className={`${em} text-[#047857]`}>repetitive work.</span>
          </Head>
          <Sub light>Automate communication workflows and make customer interactions more efficient.</Sub>
        </div>
        <div className="absolute top-[1000px] left-[72px] z-20 flex flex-col gap-2.5">
          {["Order confirmed", "Payment link sent", "Delivery update", "Feedback request"].map((t) => (
            <span key={t} className="flex w-fit items-center gap-3 rounded-full bg-white/95 px-5 py-2.5 text-[22px] font-semibold text-[#0b1f17] shadow-lg">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#10b981] text-[15px] text-white">⚡</span>
              {t}
            </span>
          ))}
        </div>
      </Slide>

      {/* 05 — MARKETING */}
      <Slide n={5} img={5} shade={DARK_BOTTOM(52)}>
        <div className="absolute right-[72px] bottom-[140px] left-[72px] z-20">
          <Eyebrow>03 · Campaigns</Eyebrow>
          <Head size={76} className="mt-6">
            Your customers. Your offers. <span className={`${em} text-[#6ee7b7]`}>One communication platform.</span>
          </Head>
          <Sub>Send promotional messages and campaigns to connect with your customers.</Sub>
        </div>
      </Slide>

      {/* 06 — PRODUCT */}
      <Slide n={6} img={6} shade={LIGHT_TOP(30)}>
        <div className={`${TOP} text-center`}>
          <div className="flex justify-center">
            <Eyebrow light>The platform</Eyebrow>
          </div>
          <Head light size={86} className="mt-7">
            One dashboard. <span className={`${em} text-[#047857]`}>Everything.</span>
          </Head>
        </div>
        <div className="absolute right-[72px] bottom-[140px] left-[72px] z-20 grid grid-cols-4 gap-3">
          {[
            ["fa-solid fa-comments", "Customer communication"],
            ["fa-solid fa-wand-magic-sparkles", "AI"],
            ["fa-solid fa-robot", "Automation"],
            ["fa-solid fa-bullhorn", "Campaigns"],
          ].map(([i, t]) => (
            <span key={t} className="flex flex-col items-center gap-2 rounded-[22px] bg-[#003d1f] px-3 py-4 text-center text-white shadow-[0_15px_30px_-15px_rgb(0_0_0/0.6)]">
              <i className={`${i} text-[26px] text-[#6ee7b7]`} />
              <span className="font-heading text-[21px] leading-tight font-semibold">{t}</span>
            </span>
          ))}
        </div>
      </Slide>

      {/* 07 — BRAND */}
      <Slide n={7} className="bg-[linear-gradient(160deg,#003d1f_0%,#005c2b_55%,#04704a_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.06)_1.5px,transparent_1.5px)] bg-[size:36px_36px]" />
        <div className="absolute top-[110px] right-[72px] left-[72px] grid grid-cols-3 gap-4">
          {[1, 3, 4, 5, 6, 2].map((i, k) => (
            <img key={i} src={IMG(i)} alt="" className={`h-[230px] w-full rounded-[24px] object-cover ${k % 2 ? "translate-y-6" : ""}`} />
          ))}
        </div>
        <div className="absolute inset-x-0 top-[560px] h-[160px] bg-[linear-gradient(180deg,transparent,#005c2b)]" />
        <div className="absolute top-[720px] right-[72px] left-[72px] z-20 flex flex-col items-center text-center">
          <img src={LOGO_WHITE} alt="AI GreenTick" style={{ height: 150 }} />
          <Head size={84} className="mt-9">
            Smarter business <span className={`${em} text-[#6ee7b7]`}>communication.</span>
          </Head>
          <div className="mt-10 flex gap-4">
            <span className="rounded-[22px] bg-white px-10 py-5 font-heading text-[30px] font-semibold text-[#005c2b]">Start free trial →</span>
            <span className="rounded-[22px] px-9 py-5 font-heading text-[30px] font-semibold text-white ring-2 ring-white/40">Book a demo</span>
          </div>
        </div>
      </Slide>
    </div>
  );
}
