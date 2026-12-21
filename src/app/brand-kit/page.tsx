/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import {
  BrandColor,
  Chip,
  ContrastPairs,
  GradientCard,
  Scale,
  TypeTester,
} from "@/components/brand-kit/palette";
import { BrandKitHero } from "@/components/brand-kit/hero";
import { TemplateEditor, TemplateGrid } from "@/components/brand-kit/studio";
import { Container } from "@/components/site";

export const metadata: Metadata = {
  title: "Brand Kit",
  description:
    "AI GreenTick brand kit: colours, typography, logo, pattern, mockups, carousel and reel templates.",
  robots: { index: false, follow: false },
};

const MOCKUPS: { file: string; label: string; wide?: boolean }[] = [
  { file: "office-building", label: "Office building", wide: true },
  { file: "signboard", label: "Signboard" },
  { file: "lapel-pin", label: "Lapel pin" },
  { file: "dashboard-laptop", label: "Dashboard", wide: true },
  { file: "hanging-banners", label: "Event banners", wide: true },
  { file: "tote-bag", label: "Tote bag" },
  { file: "app-store", label: "App store" },
  { file: "flag", label: "Flag", wide: true },
  { file: "light-posters", label: "Light posters", wide: true },
  { file: "app-notification", label: "App icon" },
  { file: "social-profile", label: "Social profile" },
  { file: "stationery", label: "Stationery", wide: true },
  { file: "business-card", label: "Business card", wide: true },
];

function Head({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="!m-0 font-heading text-sm font-semibold text-brand">
          {n}
        </p>
        <p className="!m-0 mt-1 font-heading text-3xl font-semibold tracking-[-0.03em] text-heading sm:text-4xl">
          {title}
        </p>
      </div>
      <p className="!m-0 max-w-md text-[15px] leading-relaxed text-body">
        {text}
      </p>
    </div>
  );
}

function Sub({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <p className="!m-0 font-heading text-xl font-semibold tracking-[-0.01em] text-heading">
        {title}
      </p>
      <p className="!m-0 mt-1 max-w-2xl text-sm leading-relaxed text-body">
        {text}
      </p>
    </div>
  );
}

function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-3xl border border-[#bbf7d0] bg-[#f0fdf4] p-6 sm:p-8">
        <p className="!m-0 flex items-center gap-2 font-heading text-lg font-semibold text-[#15803d]">
          <span className="flex size-7 items-center justify-center rounded-full bg-[#16a34a] text-sm text-white">
            ✓
          </span>{" "}
          Do
        </p>
        <ul className="!m-0 mt-4 flex list-none flex-col gap-2.5 !p-0 text-[15px] text-heading">
          {dos.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="text-[#16a34a]">✓</span>
              {d}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl border border-[#fecaca] bg-[#fef2f2] p-6 sm:p-8">
        <p className="!m-0 flex items-center gap-2 font-heading text-lg font-semibold text-[#b91c1c]">
          <span className="flex size-7 items-center justify-center rounded-full bg-[#ef4444] text-sm text-white">
            ✕
          </span>{" "}
          Don&apos;t
        </p>
        <ul className="!m-0 mt-4 flex list-none flex-col gap-2.5 !p-0 text-[15px] text-heading">
          {donts.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="text-[#ef4444]">✕</span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function BrandKitPage() {
  return (
    <div className="bg-white">
      <BrandKitHero />

      <Container className="flex flex-col gap-24 py-20 lg:py-28">
        {/* ───────────── 01 COLOURS ───────────── */}
        <section id="colours" className="flex scroll-mt-28 flex-col gap-14">
          <Head
            n="01"
            title="Colour palette"
            text="Sage Green leads, Aura Green brings energy, Pearl White and Dark Black carry the rest. Every value is copyable — click any swatch or row."
          />

          {/* primary brand colours */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Primary brand colours"
              text="The four colours that make AI GreenTick instantly recognisable."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <BrandColor
                name="Sage Green"
                hex="#013C22"
                role="Brand primary"
                token="--color-sage"
                fg="#ffffff"
              />
              <BrandColor
                name="Aura Green"
                hex="#C4FA9F"
                role="Secondary"
                token="--color-aura"
                fg="#013c22"
              />
              <BrandColor
                name="Pearl White"
                hex="#FAFAFA"
                role="White"
                token="--color-pearl"
                fg="#013c22"
              />
              <BrandColor
                name="Dark Black"
                hex="#020202"
                role="Black"
                token="--color-coal"
                fg="#ffffff"
              />
            </div>
          </div>

          {/* logo colours */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Logo colours"
              text="The greens inside the mark, plus the deep ground the logo sits on. Use these for the logo, covers and end cards."
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Chip name="Mark · top" hex="#02D997" note="Gradient start" />
              <Chip name="Mark · bottom" hex="#01B24F" note="Gradient end" />
              <Chip name="Deep ground" hex="#052E25" note="Logo background" />
              <Chip name="Wordmark" hex="#022021" note="Text on light" />
            </div>
          </div>

          {/* usage ratio */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Usage ratio · 60 / 30 / 10"
              text="Keep layouts mostly light. Sage Green carries the brand; Aura Green is the small spark that draws the eye."
            />
            <div className="flex h-20 overflow-hidden rounded-2xl border border-line text-sm font-semibold">
              <div className="flex flex-[6] items-end bg-white p-3 text-heading">
                60% Pearl White
              </div>
              <div className="flex flex-[3] items-end bg-[#013c22] p-3 text-white">
                30% Sage Green
              </div>
              <div className="flex flex-[1] items-end bg-[#c4fa9f] p-3 text-[#013c22]">
                10%
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [
                  "60% · Base",
                  "Pearl White and white — page and slide backgrounds.",
                ],
                [
                  "30% · Brand",
                  "Sage Green — covers, end cards, banners, stationery.",
                ],
                [
                  "10% · Impact",
                  "Aura Green — the key words and the one thing to notice.",
                ],
              ].map(([t, d]) => (
                <div
                  key={t}
                  className="rounded-2xl border border-line bg-soft p-5"
                >
                  <p className="!m-0 font-heading text-[15px] font-semibold text-heading">
                    {t}
                  </p>
                  <p className="!m-0 mt-1 text-sm leading-relaxed text-body">
                    {d}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* scales */}
          <div className="flex flex-col gap-8">
            <Sub
              title="Website UI scales"
              text="Supporting greens and neutrals for buttons, icons and screens on the website. Use lighter steps (50–200) for backgrounds, 500–700 for brand elements, 800–950 for dark surfaces and text. The outlined step is the brand base."
            />
            <Scale
              name="Emerald"
              base="600"
              steps={[
                ["50", "#ecfdf5"],
                ["100", "#d1fae5"],
                ["200", "#a7f3d0"],
                ["300", "#6ee7b7"],
                ["400", "#34d399"],
                ["500", "#10b981"],
                ["600", "#059669"],
                ["700", "#047857"],
                ["800", "#065f46"],
                ["900", "#064e3b"],
                ["950", "#022c22"],
              ]}
            />
            <Scale
              name="Forest"
              base="600"
              steps={[
                ["50", "#eefbf2"],
                ["100", "#d6f5df"],
                ["200", "#b0eac4"],
                ["300", "#7cd8a0"],
                ["400", "#45bd76"],
                ["500", "#22a058"],
                ["600", "#005c2b"],
                ["700", "#004d24"],
                ["800", "#003f1e"],
                ["900", "#003419"],
                ["950", "#001d0d"],
              ]}
            />
            <Scale
              name="Slate (neutrals)"
              base="600"
              steps={[
                ["50", "#f8fafc"],
                ["100", "#f1f5f9"],
                ["200", "#e2e8f0"],
                ["300", "#cbd5e1"],
                ["400", "#94a3b8"],
                ["500", "#64748b"],
                ["600", "#475569"],
                ["700", "#334155"],
                ["800", "#1e293b"],
                ["900", "#0f172a"],
                ["950", "#020617"],
              ]}
            />
          </div>

          {/* semantic + whatsapp */}
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
              <Sub
                title="Semantic colours"
                text="For status, alerts and data — never as a brand colour."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Chip
                  name="Success"
                  hex="#16A34A"
                  note="Delivered, approved, connected"
                />
                <Chip
                  name="Warning"
                  hex="#F59E0B"
                  note="Pending, quality rating medium"
                />
                <Chip
                  name="Error"
                  hex="#EF4444"
                  note="Failed, rejected, SLA breached"
                />
                <Chip
                  name="Info"
                  hex="#3B82F6"
                  note="Tips, links, read receipts"
                />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <Sub
                title="WhatsApp mockup colours"
                text="Only for chat screenshots and phone mockups, so they feel native."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Chip
                  name="Chat header"
                  hex="#075E54"
                  note="Top bar of a WhatsApp chat"
                />
                <Chip
                  name="Sent bubble"
                  hex="#D9FDD3"
                  note="Business / outgoing messages"
                />
                <Chip
                  name="Chat wallpaper"
                  hex="#EFEAE2"
                  note="Chat background"
                />
                <Chip
                  name="Read ticks"
                  hex="#53BDEB"
                  note="Blue double ticks"
                />
              </div>
            </div>
          </div>

          {/* gradients */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Gradients"
              text="Click to copy the CSS. Keep gradients within the green family."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <GradientCard
                name="Brand"
                css="linear-gradient(135deg, #047857 0%, #013C22 100%)"
                note="Stat slides, highlight cards"
              />
              <GradientCard
                name="Mark"
                css="linear-gradient(180deg, #02D997 0%, #01B24F 100%)"
                note="The logo gradient"
              />
              <GradientCard
                name="Mint wash"
                css="linear-gradient(180deg, #ECFDF5 0%, #FFFFFF 100%)"
                note="Light section backgrounds"
              />
              <GradientCard
                name="Night glow"
                css="radial-gradient(circle at 50% 0%, #0F7A57 0%, #013C22 60%)"
                note="Cover & end cards"
              />
            </div>
          </div>

          {/* accessibility */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Accessible pairings"
              text="Contrast ratios calculated live (WCAG 2.1). Body text needs AA (4.5:1) or better."
            />
            <ContrastPairs
              pairs={[
                { fg: "#FFFFFF", bg: "#059669", label: "White on Emerald" },
                { fg: "#FFFFFF", bg: "#013C22", label: "White on Sage Green" },
                { fg: "#013C22", bg: "#C4FA9F", label: "Sage on Aura Green" },
                {
                  fg: "#047857",
                  bg: "#FFFFFF",
                  label: "Deep emerald on white",
                },
                { fg: "#475569", bg: "#FFFFFF", label: "Slate on white" },
                { fg: "#C4FA9F", bg: "#013C22", label: "Aura on Sage Green" },
                { fg: "#FFFFFF", bg: "#10B981", label: "White on Mint Pop" },
                { fg: "#10B981", bg: "#FFFFFF", label: "Mint Pop on white" },
              ]}
            />
            <p className="!m-0 text-xs text-subtle">
              Mint Pop (#10B981) fails for small text — use it for icons, badges
              and large text only.
            </p>
          </div>

          {/* do / don't */}
          <DoDont
            dos={[
              "Lead with Pearl White backgrounds",
              "Highlight one key phrase in Aura Green on dark",
              "Keep body text Ink or Slate",
              "Use Sage Green for covers and end cards",
            ]}
            donts={[
              "Don't put Aura Green text on white",
              "Don't mix in blues, purples or reds as brand colours",
              "Don't use more than one gradient per slide",
              "Don't recolour the logo",
            ]}
          />
        </section>

        {/* ───────────── 02 TYPOGRAPHY ───────────── */}
        <section id="type" className="flex scroll-mt-28 flex-col gap-14">
          <Head
            n="02"
            title="Typography"
            text="Sora gives headlines a confident, geometric voice. Inter keeps everything you read clear at any size. Both are free on Google Fonts."
          />

          {/* brand typeface */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Brand typeface · Nuvetra"
              text="The typeface of the brand identity, in Thin, Light, Semi Bold and Bold. Until the font files are added to the website, use Sora for headlines and Inter for text."
            />
            <img
              src="/brand-kit/nuvetra-specimen.webp"
              alt="Nuvetra specimen: character set and four weights"
              width={1590}
              height={735}
              loading="lazy"
              className="h-auto w-full rounded-3xl border border-line"
            />
          </div>

          {/* families */}
          <div className="grid gap-5 lg:grid-cols-2">
            {[
              {
                name: "Sora",
                cls: "font-heading",
                role: "Headings, hooks, numbers",
                dark: true,
                link: "https://fonts.google.com/specimen/Sora",
                weights: [400, 500, 600, 700, 800],
              },
              {
                name: "Inter",
                cls: "font-sans",
                role: "Body, captions, UI, buttons",
                dark: false,
                link: "https://fonts.google.com/specimen/Inter",
                weights: [400, 500, 600, 700, 800],
              },
            ].map((f) => (
              <div
                key={f.name}
                className={`flex flex-col gap-8 rounded-3xl p-8 sm:p-10 ${f.dark ? "bg-[#013c22] text-white" : "border border-line bg-[#ecfdf5] text-heading"}`}
              >
                <div
                  className={`flex items-center justify-between text-sm ${f.dark ? "text-white/60" : "text-subtle"}`}
                >
                  <span>{f.role}</span>
                  <a
                    href={f.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${f.dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-white text-teal hover:bg-white/70"}`}
                  >
                    Get font ↗
                  </a>
                </div>
                <div className="flex items-end justify-between gap-6">
                  <p
                    className={`!m-0 ${f.cls} text-[120px] leading-[0.8] font-bold tracking-[-0.05em]`}
                  >
                    Aa
                  </p>
                  <p
                    className={`!m-0 ${f.cls} text-right text-4xl font-semibold`}
                  >
                    {f.name}
                  </p>
                </div>
                <div
                  className={`flex flex-col gap-1 border-t pt-6 ${f.dark ? "border-white/15" : "border-line"}`}
                >
                  {f.weights.map((w) => (
                    <div
                      key={w}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span
                        className={`${f.cls} text-2xl tracking-[-0.02em]`}
                        style={{ fontWeight: w }}
                      >
                        Grow on WhatsApp
                      </span>
                      <span
                        className={`font-mono text-xs ${f.dark ? "text-white/50" : "text-subtle"}`}
                      >
                        {
                          {
                            400: "Regular",
                            500: "Medium",
                            600: "SemiBold",
                            700: "Bold",
                            800: "ExtraBold",
                          }[w]
                        }{" "}
                        {w}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* glyphs */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Character set"
              text="Sora at a glance — letters, numbers and the symbols we use most (₹, %, →)."
            />
            <div className="rounded-3xl border border-line bg-white p-8 font-heading text-3xl leading-relaxed tracking-[0.04em] break-all text-heading sm:text-4xl">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz
              <br />
              <span className="text-brand">0123456789</span> ₹ $ % & @ # → ✓ ? !
              « »
            </div>
          </div>

          {/* web type scale */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Website type scale"
              text="What the website uses. Desktop / tablet / mobile sizes, line height and tracking."
            />
            <div className="overflow-hidden rounded-3xl border border-line">
              <div className="hidden grid-cols-[150px_1fr_220px] gap-4 border-b border-line bg-soft px-6 py-3 text-xs font-semibold tracking-wider text-subtle uppercase md:grid">
                <span>Style</span>
                <span>Preview</span>
                <span className="text-right">Size · LH · Tracking</span>
              </div>
              {[
                {
                  s: "Display",
                  spec: "Sora 600 · 60/48/36 · 1.1 · −3%",
                  el: (
                    <span className="font-heading text-[40px] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[60px]">
                      Take control
                    </span>
                  ),
                },
                {
                  s: "H1 · Page title",
                  spec: "Sora 600 · 46/40/32 · 1.15 · −2.5%",
                  el: (
                    <span className="font-heading text-[32px] leading-[1.15] font-semibold tracking-[-0.025em] sm:text-[46px]">
                      WhatsApp Business API
                    </span>
                  ),
                },
                {
                  s: "H2 · Section",
                  spec: "Sora 600 · 38/32/28 · 1.2 · −2.5%",
                  el: (
                    <span className="font-heading text-[28px] leading-[1.2] font-semibold tracking-[-0.025em] sm:text-[38px]">
                      One platform, every chat
                    </span>
                  ),
                },
                {
                  s: "H3 · Card title",
                  spec: "Sora 600 · 18 · 1.35 · −1%",
                  el: (
                    <span className="font-heading text-lg font-semibold tracking-[-0.01em]">
                      Shared team inbox
                    </span>
                  ),
                },
                {
                  s: "Lead",
                  spec: "Inter 400 · 17 · 1.6",
                  el: (
                    <span className="text-[17px] leading-[1.6] text-body">
                      Connect with customers where they already are.
                    </span>
                  ),
                },
                {
                  s: "Body",
                  spec: "Inter 400 · 15–16 · 1.6",
                  el: (
                    <span className="text-[15px] leading-[1.6] text-body">
                      Send campaigns, reply as a team and automate with AI.
                    </span>
                  ),
                },
                {
                  s: "Button",
                  spec: "Inter 600 · 14–15 · 1",
                  el: (
                    <span className="inline-flex rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white">
                      Start free trial →
                    </span>
                  ),
                },
                {
                  s: "Eyebrow",
                  spec: "Inter 600 · 11 · +5% · UPPER",
                  el: (
                    <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-[0.05em] text-teal uppercase">
                      WhatsApp team inbox
                    </span>
                  ),
                },
                {
                  s: "Caption",
                  spec: "Inter 400 · 12–13 · 1.5",
                  el: (
                    <span className="text-xs text-subtle">
                      Prices exclude taxes. Updated Dec 2026.
                    </span>
                  ),
                },
              ].map((r) => (
                <div
                  key={r.s}
                  className="grid items-center gap-2 border-b border-line px-6 py-5 text-heading last:border-0 md:grid-cols-[150px_1fr_220px] md:gap-4"
                >
                  <span className="text-sm font-semibold">{r.s}</span>
                  <span className="min-w-0">{r.el}</span>
                  <span className="font-mono text-xs text-subtle md:text-right">
                    {r.spec}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* social type scale */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Social type scale"
              text="For 1080px-wide carousels and reels. Bigger and bolder — they're read on a phone in under 2 seconds."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  t: "Hook / Cover",
                  spec: "Sora Bold · 96–120px · LH 1.02 · −4%",
                  el: (
                    <span className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.04em]">
                      Stop losing leads
                    </span>
                  ),
                },
                {
                  t: "Slide title",
                  spec: "Sora Bold · 72–88px · LH 1.05 · −3.5%",
                  el: (
                    <span className="font-heading text-3xl leading-[1.05] font-bold tracking-[-0.035em]">
                      Reply in seconds
                    </span>
                  ),
                },
                {
                  t: "Caption box",
                  spec: "Inter SemiBold · 44–50px · on box",
                  el: (
                    <span className="rounded-lg bg-heading px-3 py-1.5 text-lg font-semibold text-white">
                      already on WhatsApp
                    </span>
                  ),
                },
                {
                  t: "Body / note",
                  spec: "Inter Regular · 32–36px · LH 1.5",
                  el: (
                    <span className="text-base leading-normal text-body">
                      Auto-reply to common questions, 24/7.
                    </span>
                  ),
                },
              ].map((c) => (
                <div
                  key={c.t}
                  className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-6 text-heading"
                >
                  <div>{c.el}</div>
                  <div className="border-t border-line pt-3">
                    <p className="!m-0 text-sm font-semibold">{c.t}</p>
                    <p className="!m-0 font-mono text-[11px] text-subtle">
                      {c.spec}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* pairing */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Pairing in practice"
              text="Sora for the line that must be noticed; Inter for the line that explains."
            />
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
                <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-[0.05em] text-teal uppercase">
                  Campaigns
                </span>
                <p className="!m-0 mt-5 font-heading text-[34px] leading-[1.15] font-semibold tracking-[-0.025em] text-heading">
                  Reach every customer with one broadcast
                </p>
                <p className="!m-0 mt-4 text-[16px] leading-[1.6] text-body">
                  Send approved WhatsApp templates to thousands of opted-in
                  customers and track delivery, reads and replies in real time.
                </p>
                <span className="mt-6 inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white">
                  Start free trial →
                </span>
              </div>
              <div className="flex flex-col justify-center rounded-3xl bg-[#013c22] p-8 text-white sm:p-10">
                <p className="!m-0 font-heading text-[80px] leading-none font-bold tracking-[-0.05em] text-[#c4fa9f]">
                  97%
                </p>
                <p className="!m-0 mt-3 font-heading text-[28px] leading-[1.15] font-semibold tracking-[-0.02em]">
                  campaign read rate
                </p>
                <p className="!m-0 mt-3 text-[15px] leading-[1.6] text-white/70">
                  Numbers in Sora Bold, explanation in Inter Regular.
                </p>
              </div>
            </div>
          </div>

          {/* tester */}
          <div className="flex flex-col gap-5">
            <Sub
              title="Try it"
              text="Type your own headline and see it in the brand fonts."
            />
            <TypeTester />
          </div>

          <DoDont
            dos={[
              "Sentence case for headlines",
              "Tight tracking (−2% to −4%) on big Sora text",
              "Max 2 weights per slide",
              "Keep lines under ~60 characters",
            ]}
            donts={[
              "Don't use ALL CAPS for headlines (eyebrows only)",
              "Don't set body text in Sora",
              "Don't go below 28px on 1080px social",
              "Don't add other fonts",
            ]}
          />
        </section>

        {/* ───────────── 03 LOGO ───────────── */}
        <section id="logo" className="flex scroll-mt-28 flex-col gap-14">
          <Head
            n="03"
            title="Logo"
            text="One logo, used consistently. Download the files you need and follow the clear-space and minimum-size rules."
          />

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#013c22] p-6 text-white sm:p-8">
            <div>
              <p className="!m-0 font-heading text-xl font-semibold">
                Logo pack
              </p>
              <p className="!m-0 mt-1 text-sm text-white/70">
                10 versions as SVG and PNG · full logo, stacked, icon,
                one-colour, app icon · transparent backgrounds
              </p>
            </div>
            <a
              href="/brand-kit/ai-greentick-logo-pack.zip"
              download
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-teal hover:bg-mint-soft"
            >
              <i className="fa-solid fa-arrow-down-to-line" aria-hidden />{" "}
              Download logo pack (ZIP)
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                file: "ai-greentick-logo-colour",
                label: "Full logo · on light",
                bg: "bg-white",
                h: "h-24",
              },
              {
                file: "ai-greentick-logo-white",
                label: "Full logo · on dark",
                bg: "bg-[#052e25]",
                h: "h-24",
              },
              {
                file: "ai-greentick-stacked-colour",
                label: "Stacked · on light",
                bg: "bg-white",
                h: "h-32",
              },
              {
                file: "ai-greentick-stacked-white",
                label: "Stacked · on dark",
                bg: "bg-[#052e25]",
                h: "h-32",
              },
              {
                file: "ai-greentick-icon-colour",
                label: "Icon · on light",
                bg: "bg-white",
                h: "h-24",
              },
              {
                file: "ai-greentick-icon-on-dark",
                label: "Icon · on dark",
                bg: "bg-[#052e25]",
                h: "h-24",
              },
              {
                file: "ai-greentick-logo-mono-white",
                label: "One colour · white",
                bg: "bg-[#059669]",
                h: "h-24",
              },
              {
                file: "ai-greentick-logo-mono-dark",
                label: "One colour · dark",
                bg: "bg-[#c4fa9f]",
                h: "h-24",
              },
              {
                file: "ai-greentick-app-icon",
                label: "App / profile icon",
                bg: "bg-soft",
                h: "h-28",
              },
            ].map((l) => (
              <div
                key={l.file}
                className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white"
              >
                <div
                  className={`flex aspect-[16/9] items-center justify-center ${l.bg}`}
                >
                  <img
                    src={`/brand-kit/logo/${l.file}.svg`}
                    alt={l.label}
                    className={`${l.h} w-auto`}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-3">
                  <span className="text-sm font-medium text-heading">
                    {l.label}
                  </span>
                  <span className="flex gap-2">
                    {["svg", "png"].map((ext) => (
                      <a
                        key={ext}
                        href={`/brand-kit/logo/${l.file}.${ext}`}
                        download
                        aria-label={`Download ${l.label} as ${ext.toUpperCase()}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-heading hover:border-brand/40 hover:text-teal"
                      >
                        <i
                          className="fa-solid fa-arrow-down-to-line"
                          aria-hidden
                        />{" "}
                        {ext.toUpperCase()}
                      </a>
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-6 sm:p-8">
              <Sub
                title="Clear space"
                text="Keep space equal to half the height of the mark (X) free on every side. No text, edges or other logos inside it."
              />
              <div className="flex items-center justify-center rounded-2xl bg-soft p-6">
                <div className="relative border-2 border-dashed border-brand/40 p-[40px]">
                  <span className="absolute top-1 left-1/2 -translate-x-1/2 font-mono text-[11px] text-brand">
                    X
                  </span>
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[11px] text-brand">
                    X
                  </span>
                  <span className="absolute top-1/2 left-1.5 -translate-y-1/2 font-mono text-[11px] text-brand">
                    X
                  </span>
                  <span className="absolute top-1/2 right-1.5 -translate-y-1/2 font-mono text-[11px] text-brand">
                    X
                  </span>
                  <img
                    src="/brand-kit/logo/ai-greentick-logo-colour.svg"
                    alt="Logo with clear space"
                    className="h-20 w-auto"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-6 sm:p-8">
              <Sub
                title="Minimum size"
                text="Below these sizes the wordmark stops being readable — switch to the icon."
              />
              <div className="flex flex-1 flex-col justify-center gap-5 rounded-2xl bg-soft p-6">
                {[
                  {
                    h: "h-[37px]",
                    label: "Full logo · digital",
                    min: "120px wide",
                  },
                  {
                    h: "h-[32px]",
                    label: "Full logo · print",
                    min: "30mm wide",
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between gap-4"
                  >
                    <img
                      src="/brand-kit/logo/ai-greentick-logo-colour.svg"
                      alt=""
                      className={`${m.h} w-auto`}
                    />
                    <span className="text-right text-sm text-heading">
                      {m.label}
                      <span className="block font-mono text-xs text-subtle">
                        min {m.min}
                      </span>
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4">
                  <img
                    src="/brand-kit/logo/ai-greentick-icon-colour.svg"
                    alt=""
                    className="h-6 w-6"
                  />
                  <span className="text-right text-sm text-heading">
                    Icon only
                    <span className="block font-mono text-xs text-subtle">
                      min 24px
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Sub
              title="Logo misuse"
              text="Never edit the logo. These are the most common mistakes."
            />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
              {[
                {
                  label: "Don't stretch",
                  style: { transform: "scaleX(1.5)" },
                  bg: "bg-white",
                },
                {
                  label: "Don't recolour",
                  style: { filter: "hue-rotate(150deg) saturate(2)" },
                  bg: "bg-white",
                },
                {
                  label: "Don't add effects",
                  style: {
                    filter: "drop-shadow(6px 6px 2px rgb(0 0 0 / 0.6))",
                  },
                  bg: "bg-white",
                },
                {
                  label: "Don't rotate",
                  style: { transform: "rotate(-14deg)" },
                  bg: "bg-white",
                },
                {
                  label: "Don't use low contrast",
                  style: { opacity: 0.9 },
                  bg: "bg-[#01b24f]",
                },
              ].map((x) => (
                <div
                  key={x.label}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#fecaca] bg-white"
                >
                  <div
                    className={`flex aspect-[4/3] items-center justify-center overflow-hidden p-4 ${x.bg}`}
                  >
                    <img
                      src="/brand-kit/logo/ai-greentick-logo-colour.svg"
                      alt=""
                      className="h-12 w-auto max-w-[80%]"
                      style={x.style}
                    />
                  </div>
                  <p className="!m-0 flex items-center gap-2 border-t border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 text-xs font-semibold text-[#b91c1c]">
                    <span>✕</span>
                    {x.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── 04 PATTERN ───────────── */}
        <section id="pattern" className="flex scroll-mt-28 flex-col gap-8">
          <Head
            n="04"
            title="Graphic pattern"
            text="Built by repeating the mark. Use it quietly behind covers, packaging and banners — never behind small text."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {[
              { file: "pattern-dark", label: "Pattern · dark" },
              { file: "pattern-light", label: "Pattern · light" },
            ].map((p) => (
              <figure
                key={p.file}
                className="!m-0 overflow-hidden rounded-3xl border border-line bg-white"
              >
                <img
                  src={`/brand-kit/pattern/${p.file}.webp`}
                  alt={p.label}
                  loading="lazy"
                  className="block aspect-[16/9] w-full object-cover"
                />
                <figcaption className="flex items-center justify-between gap-3 px-5 py-3 text-sm font-medium text-heading">
                  {p.label}
                  <a
                    href={`/brand-kit/pattern/${p.file}.png`}
                    download
                    aria-label={`Download ${p.label} as PNG`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-heading hover:border-brand/40 hover:text-teal"
                  >
                    <i className="fa-solid fa-arrow-down-to-line" aria-hidden />{" "}
                    PNG
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ───────────── 05 MOCKUPS ───────────── */}
        <section id="mockups" className="flex scroll-mt-28 flex-col gap-8">
          <Head
            n="05"
            title="Brand mockups"
            text="How the identity looks in the real world: signage, app, stationery and merchandise. Click any image to open it full size."
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {MOCKUPS.map((m) => (
              <a
                key={m.file}
                href={`/brand-kit/mockups/${m.file}.webp`}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl bg-[#013c22] sm:rounded-3xl ${m.wide ? "col-span-2 aspect-[3/2]" : "aspect-[3/4] lg:aspect-auto lg:h-full"}`}
              >
                <img
                  src={`/brand-kit/mockups/${m.file}.webp`}
                  alt={`${m.label} mockup with the AI greentick logo`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                  {m.label}
                </span>
              </a>
            ))}
          </div>
          <a
            href="/brand-kit/ai-greentick-mockups.zip"
            download
            className="inline-flex h-11 items-center gap-2 self-start rounded-xl bg-[#013c22] px-5 text-sm font-semibold text-white hover:bg-[#052e25]"
          >
            <i className="fa-solid fa-arrow-down-to-line" aria-hidden />{" "}
            Download all mockups (ZIP)
          </a>
        </section>

        {/* ───────────── 06 EDITOR ───────────── */}
        <section id="editor" className="flex scroll-mt-28 flex-col gap-8">
          <Head
            n="06"
            title="Create a post"
            text="Pick a template, type your own text and download a ready-to-post PNG. No design tool needed."
          />
          <TemplateEditor />
        </section>

        {/* ───────────── 07 CAROUSEL ───────────── */}
        <section id="carousel" className="flex scroll-mt-28 flex-col gap-8">
          <Head
            n="07"
            title="Carousel templates"
            text="Instagram / LinkedIn carousel at 1080×1350. Cover → tip → checklist → stat → product → CTA. Download one or all."
          />
          <TemplateGrid kind="carousel" />
        </section>

        {/* ───────────── 08 REELS ───────────── */}
        <section id="reels" className="flex scroll-mt-28 flex-col gap-8">
          <Head
            n="08"
            title="Reel templates"
            text="Vertical 1080×1920 frames: hook overlay, type system, product demo and the end card."
          />
          <TemplateGrid kind="reel" />
        </section>
      </Container>
    </div>
  );
}
