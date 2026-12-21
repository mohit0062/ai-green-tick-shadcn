"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ScaledFrame } from "./frame";
import {
  CarouselChecklist,
  CarouselCover,
  CarouselCta,
  CarouselProduct,
  CarouselStat,
  CarouselTip,
  ReelCaptions,
  ReelDemo,
  ReelEnd,
  PHOTOS,
  ReelHook,
} from "./templates";

/* ───────── template registry ───────── */
type Field = { key: string; label: string; long?: boolean; photo?: boolean };
type Def = {
  id: string;
  name: string;
  kind: "carousel" | "reel";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Comp: React.ComponentType<any>;
  fields: Field[];
  defaults: Record<string, string>;
};

const handle = { key: "handle", label: "Instagram handle" };
export const TEMPLATES: Def[] = [
  {
    id: "cover",
    name: "01 · Cover",
    kind: "carousel",
    Comp: CarouselCover,
    fields: [
      { key: "tag", label: "Tag" },
      { key: "title", label: "Headline", long: true },
      { key: "highlight", label: "Words to highlight" },
      { key: "msgIn", label: "Customer message" },
      { key: "msgOut", label: "Business reply" },
      { key: "image", label: "Photo", photo: true },
      handle,
    ],
    defaults: {
      image: "order-shipped",
      tag: "WhatsApp growth tips",
      title: "5 ways to turn WhatsApp chats into repeat sales",
      highlight: "repeat sales",
      msgIn: "Hi! Is the green kurta back in stock? 👀",
      msgOut: "Yes! Size M is available. Here's 10% off 🎉",
      handle: "@aigreentick",
    },
  },
  {
    id: "tip",
    name: "02 · Tip",
    kind: "carousel",
    Comp: CarouselTip,
    fields: [
      { key: "num", label: "Number" },
      { key: "title", label: "Title", long: true },
      { key: "body", label: "Body", long: true },
      { key: "msgIn", label: "Customer message" },
      { key: "msgOut", label: "Business reply" },
      { key: "image", label: "Photo", photo: true },
      handle,
    ],
    defaults: {
      image: "local-store",
      num: "01",
      title: "Reply in seconds, not hours",
      body: "Auto-reply to common questions so no customer waits, even after business hours.",
      msgIn: "What are your store timings?",
      msgOut: "We're open 10am–9pm, Mon–Sat. Want directions? 📍",
      handle: "@aigreentick",
    },
  },
  {
    id: "checklist",
    name: "03 · Checklist",
    kind: "carousel",
    Comp: CarouselChecklist,
    fields: [
      { key: "title", label: "Title", long: true },
      { key: "item1", label: "Point 1" },
      { key: "item2", label: "Point 2" },
      { key: "item3", label: "Point 3" },
      { key: "image", label: "Photo", photo: true },
      handle,
    ],
    defaults: {
      image: "shared-inbox",
      title: "What every WhatsApp campaign needs",
      item1: "An approved message template",
      item2: "A clear, opted-in audience",
      item3: "One simple call-to-action button",
      handle: "@aigreentick",
    },
  },
  {
    id: "stat",
    name: "04 · Big stat",
    kind: "carousel",
    Comp: CarouselStat,
    fields: [
      { key: "value", label: "Big number" },
      { key: "percent", label: "Ring fill (0–100)" },
      { key: "label", label: "What it means", long: true },
      { key: "note", label: "Small note" },
      handle,
    ],
    defaults: {
      value: "98%",
      percent: "98",
      label: "of WhatsApp messages get opened",
      note: "Swap in your own stat — one number, one line.",
      handle: "@aigreentick",
    },
  },
  {
    id: "product",
    name: "05 · Product",
    kind: "carousel",
    Comp: CarouselProduct,
    fields: [
      { key: "title", label: "Title", long: true },
      { key: "highlight", label: "Words to highlight" },
      { key: "body", label: "Sub-line" },
      handle,
    ],
    defaults: {
      title: "Track every campaign in one dashboard",
      highlight: "one dashboard",
      body: "Sent, delivered, read and replied — live.",
      handle: "@aigreentick",
    },
  },
  {
    id: "cta",
    name: "06 · CTA",
    kind: "carousel",
    Comp: CarouselCta,
    fields: [
      { key: "title", label: "Headline", long: true },
      { key: "body", label: "Sub-line" },
      { key: "cta", label: "Button text" },
      { key: "site", label: "Website" },
      handle,
    ],
    defaults: {
      title: "Ready to grow on WhatsApp?",
      body: "Campaigns, shared inbox and AI chatbots — in one place.",
      cta: "Start free trial",
      site: "aigreentick.com",
      handle: "@aigreentick",
    },
  },
  {
    id: "hook",
    name: "Hook overlay",
    kind: "reel",
    Comp: ReelHook,
    fields: [
      { key: "line1", label: "Hook line 1" },
      { key: "line2", label: "Hook line 2" },
      { key: "caption", label: "Caption" },
      { key: "captionHighlight", label: "Caption highlight" },
    ],
    defaults: {
      line1: "3 WhatsApp tricks",
      line2: "to double replies",
      caption: "send a welcome message",
      captionHighlight: "welcome message",
    },
  },
  {
    id: "fonts",
    name: "Reel fonts",
    kind: "reel",
    Comp: ReelCaptions,
    fields: [],
    defaults: {},
  },
  {
    id: "demo",
    name: "Product demo",
    kind: "reel",
    Comp: ReelDemo,
    fields: [
      { key: "title", label: "Headline" },
      { key: "highlight", label: "Words to highlight" },
      { key: "shop", label: "Shop name" },
      { key: "product", label: "Product" },
      { key: "price", label: "Price" },
    ],
    defaults: {
      title: "Your shop, inside WhatsApp",
      highlight: "inside WhatsApp",
      shop: "GreenMart",
      product: "AirRun Pro",
      price: "₹3,499",
    },
  },
  {
    id: "end",
    name: "End card",
    kind: "reel",
    Comp: ReelEnd,
    fields: [
      { key: "title", label: "Headline", long: true },
      { key: "body", label: "Sub-line", long: true },
      { key: "cta", label: "Button text" },
      { key: "site", label: "Website" },
      handle,
    ],
    defaults: {
      title: "Turn chats into customers",
      body: "Official WhatsApp Business API · Campaigns · Inbox · AI chatbots",
      cta: "Start free trial",
      site: "aigreentick.com",
      handle: "@aigreentick",
    },
  },
];
const size = (d: Def) =>
  d.kind === "carousel" ? { w: 1080, h: 1350 } : { w: 1080, h: 1920 };

/* ───────── PNG export ───────── */
async function renderPng(node: HTMLElement, w: number, h: number) {
  const { toPng } = await import("html-to-image");
  const opts = {
    width: w,
    height: h,
    pixelRatio: 1,
    cacheBust: true,
    style: { transform: "none" },
  };
  await toPng(node, opts); // warm-up pass: loads fonts & images into the clone
  return toPng(node, opts);
}
function saveDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
}
const fileName = (d: Def) => `ai-greentick-${d.kind}-${d.id}.png`;

function DownloadBtn({
  onClick,
  busy,
  children,
  primary,
}: {
  onClick: () => void;
  busy?: boolean;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60",
        primary
          ? "bg-brand text-white hover:bg-brand-dark"
          : "border border-line bg-white text-heading hover:border-brand/40 hover:text-teal",
      )}
    >
      <i
        className={
          busy
            ? "fa-solid fa-spinner fa-spin"
            : "fa-solid fa-arrow-down-to-line"
        }
        aria-hidden
      />
      {children}
    </button>
  );
}

/* ───────── gallery with per-frame + ZIP download ───────── */
export function TemplateGrid({ kind }: { kind: "carousel" | "reel" }) {
  const defs = TEMPLATES.filter((t) => t.kind === kind);
  const refs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const [busy, setBusy] = React.useState<string | null>(null);

  const one = async (d: Def) => {
    const node = refs.current[d.id];
    if (!node) return;
    setBusy(d.id);
    try {
      const { w, h } = size(d);
      saveDataUrl(await renderPng(node, w, h), fileName(d));
    } finally {
      setBusy(null);
    }
  };

  const all = async () => {
    setBusy("all");
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      for (const d of defs) {
        const node = refs.current[d.id];
        if (!node) continue;
        const { w, h } = size(d);
        const url = await renderPng(node, w, h);
        zip.file(fileName(d), url.split(",")[1], { base64: true });
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const href = URL.createObjectURL(blob);
      saveDataUrl(href, `ai-greentick-${kind}-templates.zip`);
      window.setTimeout(() => URL.revokeObjectURL(href), 2000);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-end">
        <DownloadBtn primary onClick={all} busy={busy === "all"}>
          {busy === "all"
            ? "Preparing ZIP…"
            : `Download all ${kind === "carousel" ? "slides" : "frames"} (ZIP)`}
        </DownloadBtn>
      </div>
      <div
        className={cn(
          "grid gap-5",
          kind === "carousel"
            ? "grid-cols-2 lg:grid-cols-3"
            : "grid-cols-2 lg:grid-cols-4",
        )}
      >
        {defs.map((d) => {
          const { w, h } = size(d);
          return (
            <ScaledFrame
              key={d.id}
              width={w}
              height={h}
              label={d.name}
              innerRef={(el) => {
                refs.current[d.id] = el;
              }}
              action={
                <DownloadBtn onClick={() => one(d)} busy={busy === d.id}>
                  PNG
                </DownloadBtn>
              }
            >
              <d.Comp />
            </ScaledFrame>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── live editor ───────── */
export function TemplateEditor() {
  const editable = TEMPLATES.filter((t) => t.fields.length);
  const [id, setId] = React.useState(editable[0].id);
  const def = editable.find((t) => t.id === id)!;
  const [values, setValues] = React.useState<
    Record<string, Record<string, string>>
  >({});
  const v = { ...def.defaults, ...values[id] };
  const ref = React.useRef<HTMLDivElement>(null);
  const [busy, setBusy] = React.useState(false);
  const { w, h } = size(def);

  const set = (k: string, val: string) =>
    setValues((s) => ({ ...s, [id]: { ...s[id], [k]: val } }));
  const download = async () => {
    if (!ref.current) return;
    setBusy(true);
    try {
      saveDataUrl(
        await renderPng(ref.current, w, h),
        `ai-greentick-${def.id}-custom.png`,
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-8 rounded-3xl border border-line bg-soft p-5 sm:p-8 lg:grid-cols-[1fr_380px]">
      <div className="flex min-w-0 flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {editable.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setId(t.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                t.id === id
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-heading hover:border-brand/40",
              )}
            >
              {t.kind === "reel" ? "🎬 " : "▦ "}
              {t.name.replace(/^\d+ · /, "")}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {def.fields.map((f) => (
            <label
              key={f.key}
              className={cn("flex flex-col gap-1.5", f.long && "sm:col-span-2")}
            >
              <span className="text-xs font-semibold tracking-wide text-subtle uppercase">
                {f.label}
              </span>
              {f.photo ? (
                <div className="grid grid-cols-4 gap-2">
                  {PHOTOS.map((ph) => (
                    <button
                      key={ph.id}
                      type="button"
                      title={ph.label}
                      onClick={() => set(f.key, ph.id)}
                      className={cn(
                        "aspect-square overflow-hidden rounded-xl border-2 p-0 transition",
                        v[f.key] === ph.id
                          ? "border-brand ring-3 ring-brand/20"
                          : "border-transparent opacity-80 hover:opacity-100",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/brand-kit/photos/${ph.id}.jpg`}
                        alt={ph.label}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : f.long ? (
                <textarea
                  rows={2}
                  value={v[f.key] ?? ""}
                  onChange={(e) => set(f.key, e.target.value)}
                  className="w-full resize-none rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-heading outline-none focus:border-brand focus:ring-3 focus:ring-brand/15"
                />
              ) : (
                <input
                  value={v[f.key] ?? ""}
                  onChange={(e) => set(f.key, e.target.value)}
                  className="h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-heading outline-none focus:border-brand focus:ring-3 focus:ring-brand/15"
                />
              )}
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={download}
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            <i
              className={
                busy
                  ? "fa-solid fa-spinner fa-spin"
                  : "fa-solid fa-arrow-down-to-line"
              }
              aria-hidden
            />
            {busy ? "Rendering…" : `Download PNG (${w}×${h})`}
          </button>
          <button
            type="button"
            onClick={() => setValues((s) => ({ ...s, [id]: {} }))}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-5 text-sm font-semibold text-heading hover:border-brand/40"
          >
            <i className="fa-solid fa-rotate-left" aria-hidden /> Reset text
          </button>
        </div>
        <p className="!m-0 text-xs text-subtle">
          Tip: keep headlines under ~45 characters so they fit in 2–3 lines.
        </p>
      </div>
      <div
        className={cn(
          "mx-auto w-full",
          def.kind === "reel" ? "max-w-[280px]" : "max-w-[380px]",
        )}
      >
        <ScaledFrame width={w} height={h} label="Live preview" innerRef={ref}>
          <def.Comp {...v} />
        </ScaledFrame>
      </div>
    </div>
  );
}
