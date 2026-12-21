/* eslint-disable @next/next/no-img-element */
import { Container, Eyebrow } from "@/components/site";
import { ScaledFrame } from "./frame";
import { CarouselCover, ReelEnd } from "./templates";

const SECTIONS = [
  { id: "colours", label: "Colours" },
  { id: "type", label: "Typography" },
  { id: "logo", label: "Logo" },
  { id: "pattern", label: "Pattern" },
  { id: "mockups", label: "Mockups" },
  { id: "editor", label: "Create a post" },
  { id: "carousel", label: "Carousel" },
  { id: "reels", label: "Reels" },
];

const SWATCHES = [
  "#013C22",
  "#052E25",
  "#01B24F",
  "#02D997",
  "#C4FA9F",
  "#FAFAFA",
];

/** Brand kit hero: copy on the left, a collage of real brand assets on the right. */
export function BrandKitHero() {
  return (
    <section className="relative overflow-hidden bg-[#013c22] pt-28 pb-16 text-white lg:pt-32 lg:pb-24">
      <div className="pointer-events-none absolute -top-40 -left-40 size-[620px] rounded-full bg-[#10b981]/35 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-10%] bottom-[-30%] size-[700px] rounded-full bg-[#34d399]/25 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:linear-gradient(180deg,#000,transparent_90%)]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        {/* copy */}
        <div className="flex flex-col items-start gap-6 text-left">
          <img
            src="/brand-kit/logo/ai-greentick-logo-white.png"
            alt="AI GreenTick"
            className="h-20 w-auto"
          />
          <Eyebrow dark>Brand kit · v2</Eyebrow>
          <p className="!m-0 font-heading text-[40px] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[54px]">
            Everything you need to create{" "}
            <span className="text-[#c4fa9f]">on-brand</span> content
          </p>
          <p className="!m-0 max-w-lg text-white/70 sm:text-[17px]">
            Logo, colours, pattern, mockups and ready-to-post carousel & reel
            templates — edit the text, download the PNG, post.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#editor"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-[15px] font-semibold text-teal hover:bg-mint-soft"
            >
              <i className="fa-solid fa-wand-magic-sparkles" aria-hidden />{" "}
              Create a post
            </a>
            <a
              href="/brand-kit/ai-greentick-logo-pack.zip"
              download
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-[15px] font-semibold text-white hover:bg-white/20"
            >
              <i className="fa-solid fa-arrow-down-to-line" aria-hidden /> Logo
              pack
            </a>
          </div>
          <nav className="mt-2 flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/80 hover:bg-white hover:text-teal"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <div className="mt-2 flex items-center gap-4 border-t border-white/15 pt-5 text-sm text-white/70">
            {[
              ["4", "brand colours"],
              ["13", "mockups"],
              ["10", "templates"],
              ["20", "logo files"],
            ].map(([n, l]) => (
              <span key={l} className="flex flex-col">
                <span className="font-heading text-2xl font-semibold text-white">
                  {n}
                </span>
                {l}
              </span>
            ))}
          </div>
        </div>

        {/* collage (desktop/tablet) */}
        <div className="relative mx-auto hidden h-[600px] w-full max-w-[600px] md:block">
          {/* photo, back left */}
          <div className="absolute top-[30px] left-0 h-[250px] w-[210px] -rotate-6 overflow-hidden rounded-[28px] border-[6px] border-white/10 shadow-2xl">
            <img
              src="/brand-kit/photos/shop-owner.jpg"
              alt=""
              className="h-full w-full object-cover object-[45%_40%]"
            />
          </div>
          {/* photo, back bottom-left */}
          <div className="absolute bottom-[20px] left-[30px] h-[210px] w-[230px] rotate-3 overflow-hidden rounded-[28px] border-[6px] border-white/10 shadow-2xl">
            <img
              src="/brand-kit/photos/clinic.jpg"
              alt=""
              className="h-full w-full object-cover object-[60%_40%]"
            />
          </div>
          {/* carousel cover, centre */}
          <div className="absolute top-[40px] left-[150px] w-[300px] -rotate-2 drop-shadow-[0_40px_60px_rgb(0_0_0/0.45)]">
            <ScaledFrame width={1080} height={1350}>
              <CarouselCover
                image="d2c-brand"
                title="Turn WhatsApp chats into repeat sales"
              />
            </ScaledFrame>
          </div>
          {/* reel end card, front right */}
          <div className="absolute top-[150px] right-0 w-[190px] rotate-6 drop-shadow-[0_40px_60px_rgb(0_0_0/0.5)]">
            <ScaledFrame width={1080} height={1920}>
              <ReelEnd />
            </ScaledFrame>
          </div>
          {/* palette chip */}
          <div className="absolute top-[0px] right-[40px] flex items-center gap-1.5 rounded-full bg-white p-2 shadow-xl">
            {SWATCHES.map((c) => (
              <span
                key={c}
                className="size-7 rounded-full ring-1 ring-black/5"
                style={{ background: c }}
              />
            ))}
          </div>
          {/* type chip */}
          <div className="absolute bottom-[40px] left-[280px] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-heading shadow-xl">
            <span className="font-heading text-3xl leading-none font-bold tracking-[-0.04em]">
              Aa
            </span>
            <span className="flex flex-col text-xs leading-tight">
              <span className="font-heading text-sm font-semibold">
                Sora + Inter
              </span>
              <span className="text-subtle">Brand typefaces</span>
            </span>
          </div>
          {/* app icon */}
          <img
            src="/brand-kit/logo/ai-greentick-app-icon.png"
            alt=""
            className="absolute right-[20px] bottom-[30px] size-[84px] -rotate-6 drop-shadow-2xl"
          />
          {/* download toast */}
          <div className="absolute top-[300px] -left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-heading shadow-xl">
            <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-brand">
              <i className="fa-solid fa-arrow-down-to-line" aria-hidden />
            </span>
            <span className="flex flex-col text-xs leading-tight">
              <span className="text-sm font-semibold">cover.png</span>
              <span className="text-subtle">1080 × 1350 · ready</span>
            </span>
          </div>
        </div>

        {/* mobile photo strip */}
        <div className="grid grid-cols-3 gap-3 md:hidden">
          {["shop-owner", "d2c-brand", "clinic"].map((id) => (
            <img
              key={id}
              src={`/brand-kit/photos/${id}.jpg`}
              alt=""
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
