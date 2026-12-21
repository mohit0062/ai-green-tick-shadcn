/* eslint-disable @next/next/no-img-element */
// Social templates authored at real export size (carousel 1080×1350, reels 1080×1920).
// Text uses <p>/<div> (not h1–h6) so site-wide heading rules never resize them.
// Every template takes optional text props so the editor can change copy live.
import * as React from "react";

const LOGO = "/brand-kit/logo/ai-greentick-logo-colour.png";
const LOGO_ON_DARK = "/brand-kit/logo/ai-greentick-logo-white.png";
const APP_ICON = "/brand-kit/logo/ai-greentick-app-icon.png";
const F = "font-heading"; // Sora

function Logo({ white, h = 88 }: { white?: boolean; h?: number }) {
  return (
    <img
      src={white ? LOGO_ON_DARK : LOGO}
      alt="AI GreenTick"
      style={{ height: h, width: "auto" }}
    />
  );
}

function Bar({ white, page }: { white?: boolean; page: string }) {
  return (
    <div className="absolute top-[60px] right-[80px] left-[80px] flex items-center justify-between">
      <Logo white={white} />
      <span
        className={`${F} text-[26px] font-semibold ${white ? "text-white/70" : "text-brand"}`}
      >
        {page}
      </span>
    </div>
  );
}

function Foot({
  white,
  cta = "Next",
  handle,
}: {
  white?: boolean;
  cta?: string;
  handle: string;
}) {
  return (
    <div className="absolute right-[80px] bottom-[72px] left-[80px] flex items-center justify-between">
      <span
        className={`text-[26px] font-medium ${white ? "text-white/70" : "text-body"}`}
      >
        {handle}
      </span>
      <span
        className={`${F} flex items-center gap-3 rounded-full px-9 py-[18px] text-[28px] font-semibold ${white ? "bg-white text-teal" : "bg-brand text-white"}`}
      >
        {cta} <span aria-hidden>→</span>
      </span>
    </div>
  );
}

function Bubble({
  side,
  children,
  time = "10:42",
}: {
  side: "in" | "out";
  children: React.ReactNode;
  time?: string;
}) {
  const out = side === "out";
  return (
    <div className={`flex ${out ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[620px] rounded-[28px] px-8 py-6 text-[32px] leading-snug text-[#111b21] shadow-[0_8px_24px_-8px_rgb(0_0_0/0.25)] ${
          out ? "rounded-tr-md bg-[#d9fdd3]" : "rounded-tl-md bg-white"
        }`}
      >
        {children}
        <div className="mt-2 flex items-center justify-end gap-2 text-[20px] text-[#667781]">
          {time} {out && <span className="text-[#53bdeb]">✓✓</span>}
        </div>
      </div>
    </div>
  );
}

/** Renders `text` with `highlight` (if present) in the given colour class. */
function Hi({
  text,
  highlight,
  cls,
}: {
  text: string;
  highlight?: string;
  cls: string;
}) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [a, b] = text.split(highlight);
  return (
    <>
      {a}
      <span className={cls}>{highlight}</span>
      {b}
    </>
  );
}

const glow = "pointer-events-none absolute rounded-full blur-[120px]";
const dots =
  "absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_2px,transparent_2px)] bg-[size:48px_48px]";
const H = "@aigreentick";

/** Brand photos (public/brand-kit/photos) — real customers using WhatsApp. */
export const PHOTOS = [
  { id: "shop-owner", label: "Shop owner" },
  { id: "order-shipped", label: "Order shipped" },
  { id: "local-store", label: "Local store" },
  { id: "d2c-brand", label: "D2C brand" },
  { id: "shared-inbox", label: "Shared inbox" },
  { id: "team", label: "Team" },
  { id: "clinic", label: "Clinic" },
  { id: "students", label: "Students" },
];
const photo = (id: string) => `/brand-kit/photos/${id}.jpg`;

function Faces({ white, text }: { white?: boolean; text: string }) {
  return (
    <div className="flex items-center justify-center gap-6">
      <div className="flex">
        {["shop-owner", "clinic", "team", "students", "d2c-brand"].map((id, i) => (
          <img
            key={id}
            src={`/brand-kit/faces/${id}.jpg`}
            alt=""
            className={`size-[96px] rounded-full object-cover ring-[6px] ${white ? "ring-[#047857]" : "ring-white"}`}
            style={{ marginLeft: i ? -26 : 0 }}
          />
        ))}
      </div>
      <span
        className={`text-[30px] font-medium ${white ? "text-white/85" : "text-body"}`}
      >
        {text}
      </span>
    </div>
  );
}

/* ───────────── Carousel 1080×1350 ───────────── */

export type CoverProps = {
  tag?: string;
  title?: string;
  highlight?: string;
  msgIn?: string;
  msgOut?: string;
  handle?: string;
  image?: string;
};
export function CarouselCover({
  tag = "WhatsApp growth tips",
  title = "5 ways to turn WhatsApp chats into repeat sales",
  highlight = "repeat sales",
  msgIn = "Hi! Is the green kurta back in stock? 👀",
  msgOut = "Yes! Size M is available. Here's 10% off 🎉",
  handle = H,
  image = "order-shipped",
}: CoverProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#013c22] text-white">
      <div
        className={`${glow} -top-40 -left-40 size-[700px] bg-[#10b981]/45`}
      />
      <div
        className={`${glow} -right-40 -bottom-60 size-[700px] bg-[#34d399]/30`}
      />
      <div className={dots} />
      <Bar white page="01 / 06" />
      <div className="absolute top-[250px] right-[80px] left-[80px]">
        <span className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-7 py-3 text-[24px] font-semibold tracking-[0.12em] uppercase">
          <span className="size-3 rounded-full bg-[#34d399]" /> {tag}
        </span>
        <p
          className={`${F} mt-12 text-[100px] leading-[1.02] font-bold tracking-[-0.04em]`}
        >
          <Hi text={title} highlight={highlight} cls="text-[#c4fa9f]" />
        </p>
      </div>
      <div className="absolute right-[80px] bottom-[170px] h-[470px] w-[560px] overflow-hidden rounded-[44px] border-[8px] border-white/15 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
        <img src={photo(image)} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute bottom-[200px] left-[80px] flex w-[500px] flex-col gap-5">
        <Bubble side="in">{msgIn}</Bubble>
        <Bubble side="out">{msgOut}</Bubble>
      </div>
      <Foot white cta="Swipe" handle={handle} />
    </div>
  );
}

export type TipProps = {
  num?: string;
  title?: string;
  body?: string;
  msgIn?: string;
  msgOut?: string;
  handle?: string;
  image?: string;
};
export function CarouselTip({
  num = "01",
  title = "Reply in seconds, not hours",
  body = "Auto-reply to common questions so no customer waits, even after business hours.",
  msgIn = "What are your store timings?",
  msgOut = "We're open 10am–9pm, Mon–Sat. Want directions? 📍",
  handle = H,
  image = "local-store",
}: TipProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-[#059669] to-[#34d399]" />
      <Bar page="02 / 06" />
      <div className="absolute top-[170px] right-[80px] size-[270px] overflow-hidden rounded-full border-[10px] border-[#ecfdf5] shadow-[0_24px_48px_-20px_rgb(5_150_105/0.5)]">
        <img
          src={photo(image)}
          alt=""
          className="h-full w-full object-cover object-[60%_35%]"
        />
      </div>
      <div className="absolute top-[220px] right-[80px] left-[80px]">
        <p
          className={`${F} bg-gradient-to-b from-[#a7f3d0] to-[#ecfdf5] bg-clip-text text-[240px] leading-none font-bold text-transparent`}
        >
          {num}
        </p>
        <p
          className={`${F} -mt-6 text-[84px] leading-[1.05] font-bold tracking-[-0.035em] text-heading`}
        >
          {title}
        </p>
        <p className="mt-8 text-[36px] leading-[1.5] text-body">{body}</p>
      </div>
      <div className="absolute right-[80px] bottom-[190px] left-[80px] rounded-[40px] bg-[#efeae2] p-10">
        <div className="flex flex-col gap-5">
          <Bubble side="in" time="23:14">
            {msgIn}
          </Bubble>
          <Bubble side="out" time="23:14">
            {msgOut}
          </Bubble>
        </div>
      </div>
      <Foot handle={handle} />
    </div>
  );
}

export type ChecklistProps = {
  title?: string;
  item1?: string;
  item2?: string;
  item3?: string;
  handle?: string;
  image?: string;
};
export function CarouselChecklist({
  title = "What every WhatsApp campaign needs",
  item1 = "An approved message template",
  item2 = "A clear, opted-in audience",
  item3 = "One simple call-to-action button",
  handle = H,
  image = "shared-inbox",
}: ChecklistProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#ecfdf5]">
      <div
        className={`${glow} -top-60 -right-40 size-[600px] bg-[#6ee7b7]/50`}
      />
      <Bar page="03 / 06" />
      <div className="absolute top-[200px] right-[80px] h-[340px] w-[260px] overflow-hidden rounded-[40px] border-[8px] border-white shadow-[0_24px_48px_-20px_rgb(5_150_105/0.5)]">
        <img
          src={photo(image)}
          alt=""
          className="h-full w-full object-cover object-[55%_40%]"
        />
      </div>
      <div className="absolute top-[240px] left-[80px] w-[620px]">
        <span className="rounded-full bg-white px-7 py-3 text-[24px] font-semibold tracking-[0.12em] text-teal uppercase shadow-sm">
          Checklist
        </span>
        <p
          className={`${F} mt-12 text-[76px] leading-[1.05] font-bold tracking-[-0.035em] text-heading`}
        >
          {title}
        </p>
      </div>
      <div className="absolute top-[640px] right-[80px] left-[80px] flex flex-col gap-5">
        {[item1, item2, item3].map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-8 rounded-[32px] bg-white px-9 py-8 shadow-[0_12px_32px_-16px_rgb(5_150_105/0.35)]"
          >
            <span className="flex size-[84px] shrink-0 items-center justify-center rounded-[24px] bg-gradient-to-br from-[#10b981] to-[#047857] text-[40px] font-bold text-white">
              {i + 1}
            </span>
            <span className={`${F} text-[40px] font-semibold text-heading`}>
              {t}
            </span>
          </div>
        ))}
      </div>
      <Foot handle={handle} />
    </div>
  );
}

export type StatProps = {
  value?: string;
  percent?: string;
  label?: string;
  note?: string;
  handle?: string;
};
export function CarouselStat({
  value = "98%",
  percent = "98",
  label = "of WhatsApp messages get opened",
  note = "Swap in your own stat — one number, one line.",
  handle = H,
}: StatProps) {
  const r = 150,
    c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, parseFloat(percent) || 0)) / 100;
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#047857] to-[#013c22] text-white">
      <div
        className={`${glow} top-1/3 left-1/2 size-[700px] -translate-x-1/2 bg-[#34d399]/35`}
      />
      <Bar white page="04 / 06" />
      <div className="absolute top-[250px] left-1/2 -translate-x-1/2">
        <svg width="420" height="420" viewBox="0 0 420 420">
          <circle
            cx="210"
            cy="210"
            r={r}
            fill="none"
            stroke="rgb(255 255 255 / 0.15)"
            strokeWidth="36"
          />
          <circle
            cx="210"
            cy="210"
            r={r}
            fill="none"
            stroke="#c4fa9f"
            strokeWidth="36"
            strokeLinecap="round"
            strokeDasharray={`${c * pct} ${c}`}
            transform="rotate(-90 210 210)"
          />
        </svg>
        <p
          className={`${F} absolute inset-0 flex items-center justify-center text-[110px] font-bold tracking-[-0.04em]`}
        >
          {value}
        </p>
      </div>
      <div className="absolute top-[740px] right-[80px] left-[80px] text-center">
        <p
          className={`${F} text-[72px] leading-[1.1] font-bold tracking-[-0.03em]`}
        >
          {label}
        </p>
        <p className="mt-8 text-[32px] leading-[1.5] text-white/70">{note}</p>
      </div>
      <div className="absolute top-[1070px] right-0 left-0">
        <Faces white text="Trusted by 620K+ businesses" />
      </div>
      <Foot white handle={handle} />
    </div>
  );
}

export type ProductProps = {
  title?: string;
  highlight?: string;
  body?: string;
  handle?: string;
};
export function CarouselProduct({
  title = "Track every campaign in one dashboard",
  highlight = "one dashboard",
  body = "Sent, delivered, read and replied — live.",
  handle = H,
}: ProductProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-[#059669] to-[#34d399]" />
      <Bar page="05 / 06" />
      <div className="absolute top-[230px] right-[80px] left-[80px]">
        <p
          className={`${F} text-[84px] leading-[1.05] font-bold tracking-[-0.035em] text-heading`}
        >
          <Hi text={title} highlight={highlight} cls="text-brand" />
        </p>
        <p className="mt-8 text-[34px] leading-[1.5] text-body">{body}</p>
      </div>
      <div className="absolute top-[600px] right-[-120px] left-[80px] h-[520px] overflow-hidden rounded-[32px] border-[6px] border-white bg-white shadow-[0_40px_80px_-30px_rgb(5_150_105/0.55)]">
        <div className="flex items-center gap-3 bg-[#f1f5f9] px-6 py-4">
          <span className="size-4 rounded-full bg-[#ff5f57]" />
          <span className="size-4 rounded-full bg-[#febc2e]" />
          <span className="size-4 rounded-full bg-[#28c840]" />
        </div>
        <img
          src="/assets/img/dashboard/campaign-overview.webp"
          alt=""
          className="block w-full"
        />
      </div>
      <Foot handle={handle} />
    </div>
  );
}

export type CtaProps = {
  title?: string;
  body?: string;
  cta?: string;
  site?: string;
  handle?: string;
};
export function CarouselCta({
  title = "Ready to grow on WhatsApp?",
  body = "Campaigns, shared inbox and AI chatbots — in one place.",
  cta = "Start free trial",
  site = "aigreentick.com",
  handle = H,
}: CtaProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#013c22] text-white">
      <div
        className={`${glow} -top-60 left-1/2 size-[800px] -translate-x-1/2 bg-[#10b981]/45`}
      />
      <div className={dots} />
      <div className="absolute top-[200px] right-0 left-0 flex justify-center">
        <Logo white h={140} />
      </div>
      <div className="absolute top-[380px] right-[80px] left-[80px] text-center">
        <p
          className={`${F} text-[96px] leading-[1.04] font-bold tracking-[-0.04em]`}
        >
          {title}
        </p>
        <p className="mt-8 text-[34px] leading-[1.5] text-white/75">{body}</p>
        <div
          className={`${F} mt-14 inline-flex items-center gap-4 rounded-[28px] bg-white px-16 py-9 text-[44px] font-semibold text-teal`}
        >
          {cta} <span aria-hidden>→</span>
        </div>
        <p className={`${F} mt-10 text-[32px] font-semibold text-[#c4fa9f]`}>
          {site}
        </p>
      </div>
      <div className="absolute top-[1075px] right-0 left-0">
        <Faces white text="Join 620K+ businesses" />
      </div>
      <div className="absolute right-0 bottom-[90px] left-0 flex justify-center gap-10 text-[28px] text-white/70">
        <span>🔖 Save</span>
        <span>↗ Share</span>
        <span>➕ Follow {handle}</span>
      </div>
    </div>
  );
}

/* ───────────── Reels 1080×1920 ───────────── */

export type HookProps = {
  line1?: string;
  line2?: string;
  caption?: string;
  captionHighlight?: string;
};
export function ReelHook({
  line1 = "3 WhatsApp tricks",
  line2 = "to double replies",
  caption = "send a welcome message",
  captionHighlight = "welcome message",
}: HookProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b1220]">
      <img
        src="/assets/img/hero/healthcare-reception.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(2_6_23/0.55)_0%,transparent_35%,transparent_60%,rgb(2_6_23/0.75)_100%)]" />
      <div className="absolute top-[200px] right-[70px] left-[70px] flex flex-col items-start gap-4">
        <span
          className={`${F} rounded-[24px] bg-white px-9 py-5 text-[88px] leading-[1.05] font-bold tracking-[-0.03em] text-heading`}
        >
          {line1}
        </span>
        <span
          className={`${F} rounded-[24px] bg-[#10b981] px-9 py-5 text-[88px] leading-[1.05] font-bold tracking-[-0.03em] text-white`}
        >
          {line2}
        </span>
      </div>
      <div className="absolute right-0 bottom-[420px] left-0 flex justify-center">
        <span className="rounded-[20px] bg-black/70 px-8 py-4 text-[50px] font-semibold text-white">
          <Hi
            text={caption}
            highlight={captionHighlight}
            cls="text-[#c4fa9f]"
          />
        </span>
      </div>
      <div className="absolute bottom-[200px] left-[60px] flex items-center gap-6 rounded-full bg-white py-5 pr-12 pl-5 shadow-2xl">
        <img src={APP_ICON} alt="" className="size-[100px]" />
        <span className="flex flex-col">
          <span className={`${F} text-[40px] font-bold text-heading`}>
            AI GreenTick
          </span>
          <span className="text-[26px] text-body">WhatsApp Business API</span>
        </span>
      </div>
    </div>
  );
}

export function ReelCaptions() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#ecfdf5]">
      <div className="absolute top-[110px] left-[80px]">
        <Logo h={100} />
      </div>
      <div className="absolute top-[260px] right-[80px] left-[80px]">
        <p className="text-[26px] font-semibold tracking-[0.14em] text-teal uppercase">
          Reel type system
        </p>
        <p
          className={`${F} mt-4 text-[100px] leading-none font-bold tracking-[-0.04em] text-heading`}
        >
          Fonts
        </p>
      </div>
      <div className="absolute top-[500px] right-[80px] left-[80px] flex flex-col gap-8">
        {[
          {
            tag: "Hook · Sora Bold · 96–120px",
            el: (
              <p
                className={`${F} text-[104px] leading-[1.02] font-bold tracking-[-0.04em] text-heading`}
              >
                Stop losing leads
              </p>
            ),
          },
          {
            tag: "Subtitle · Sora SemiBold · 56–64px",
            el: (
              <p className={`${F} text-[60px] font-semibold text-teal`}>
                Reply faster with AI
              </p>
            ),
          },
          {
            tag: "Caption · Inter SemiBold · 44px · on box",
            el: (
              <div className="flex flex-col items-start gap-3">
                <span className="rounded-[16px] bg-heading px-6 py-3 text-[44px] font-semibold text-white">
                  your customers are
                </span>
                <span className="rounded-[16px] bg-[#10b981] px-6 py-3 text-[44px] font-semibold text-white">
                  already on WhatsApp
                </span>
              </div>
            ),
          },
          {
            tag: "Body · Inter Regular · 32px",
            el: (
              <p className="text-[34px] leading-[1.5] text-body">
                Supporting lines, disclaimers and on-screen notes.
              </p>
            ),
          },
        ].map((b) => (
          <div
            key={b.tag}
            className="rounded-[36px] bg-white p-12 shadow-[0_12px_32px_-16px_rgb(5_150_105/0.3)]"
          >
            <p className="mb-6 text-[22px] font-semibold tracking-[0.12em] text-subtle uppercase">
              {b.tag}
            </p>
            {b.el}
          </div>
        ))}
      </div>
    </div>
  );
}

export type DemoProps = {
  title?: string;
  highlight?: string;
  shop?: string;
  product?: string;
  price?: string;
};
export function ReelDemo({
  title = "Your shop, inside WhatsApp",
  highlight = "inside WhatsApp",
  shop = "GreenMart",
  product = "AirRun Pro",
  price = "₹3,499",
}: DemoProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#ecfdf5] to-white">
      <div
        className={`${glow} top-[500px] left-1/2 size-[800px] -translate-x-1/2 bg-[#6ee7b7]/50`}
      />
      <div className="absolute top-[150px] right-[80px] left-[80px] text-center">
        <p
          className={`${F} text-[88px] leading-[1.05] font-bold tracking-[-0.035em] text-heading`}
        >
          <Hi text={title} highlight={highlight} cls="text-brand" />
        </p>
      </div>
      <div className="absolute top-[480px] left-1/2 h-[1260px] w-[620px] -translate-x-1/2 rounded-[90px] bg-[#0b1220] p-5 shadow-[0_60px_120px_-40px_rgb(5_150_105/0.6)]">
        <div className="flex h-full flex-col overflow-hidden rounded-[72px] bg-[#efeae2]">
          <div className="flex items-center gap-5 bg-[#075e54] px-8 pt-16 pb-7 text-white">
            <span className="flex size-[80px] items-center justify-center rounded-full bg-[#10b981] text-[36px] font-bold">
              {shop.charAt(0)}
            </span>
            <span className="flex flex-col">
              <span className="text-[34px] font-semibold">{shop}</span>
              <span className="text-[22px] text-white/70">online</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-5 p-7">
            <Bubble side="in">Show me running shoes 👟</Bubble>
            <div className="w-[440px] overflow-hidden rounded-[28px] bg-white shadow-md">
              <div className="flex h-[220px] items-center justify-center bg-gradient-to-br from-[#d1fae5] to-[#a7f3d0] text-[120px]">
                👟
              </div>
              <div className="p-6">
                <p className="text-[30px] font-semibold text-heading">
                  {product}
                </p>
                <p className="text-[26px] text-body">{price} · In stock</p>
                <p className="mt-4 border-t border-line pt-4 text-center text-[28px] font-semibold text-teal">
                  🛒 Add to cart
                </p>
              </div>
            </div>
            <Bubble side="out">Added! Pay with UPI to confirm ✅</Bubble>
          </div>
        </div>
      </div>
    </div>
  );
}

export type EndProps = {
  title?: string;
  body?: string;
  cta?: string;
  site?: string;
  handle?: string;
};
export function ReelEnd({
  title = "Turn chats into customers",
  body = "Official WhatsApp Business API · Campaigns · Inbox · AI chatbots",
  cta = "Start free trial",
  site = "aigreentick.com",
  handle = H,
}: EndProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#013c22] text-white">
      <div
        className={`${glow} top-[300px] left-1/2 size-[900px] -translate-x-1/2 bg-[#10b981]/50`}
      />
      <div className={dots} />
      <div className="absolute top-[420px] right-0 left-0 flex justify-center">
        <img
          src="/assets/img/hero/whatsapp-3d.svg"
          alt=""
          style={{ width: 220, height: 220 }}
        />
      </div>
      <div className="absolute top-[690px] right-0 left-0 flex justify-center">
        <Logo white h={170} />
      </div>
      <div className="absolute top-[900px] right-[80px] left-[80px] text-center">
        <p
          className={`${F} text-[96px] leading-[1.04] font-bold tracking-[-0.04em]`}
        >
          {title}
        </p>
        <p className="mt-8 text-[34px] leading-[1.5] text-white/75">{body}</p>
        <div
          className={`${F} mt-16 inline-flex items-center gap-4 rounded-[28px] bg-white px-16 py-10 text-[48px] font-semibold text-teal`}
        >
          {cta} <span aria-hidden>→</span>
        </div>
        <p className={`${F} mt-12 text-[40px] font-semibold text-[#c4fa9f]`}>
          {site}
        </p>
      </div>
      <p className="absolute right-0 bottom-[180px] left-0 text-center text-[30px] text-white/70">
        Follow {handle} for more WhatsApp tips
      </p>
    </div>
  );
}
