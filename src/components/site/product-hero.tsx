import * as React from "react";
import { CtaPair, SIGNUP_URL } from "./cta";
import { Container } from "./layout";
import { SiteImage } from "./site-image";

export type HeroStat = { label: string; value: string; icon: string };

type ProductHeroProps = {
  eyebrow?: string;
  title: string;
  /** Part of the title rendered in brand green. */
  highlight?: string;
  description: React.ReactNode;
  /** Optional second paragraph. */
  note?: React.ReactNode;
  /** Dashboard screenshot shown inside the green panel. */
  image: string;
  imageAlt: string;
  /** Optional real-world photo filling the panel; the dashboard then floats over it as a pop-up window. */
  photo?: string;
  photoAlt?: string;
  /** Small chat bubble shown on the top-left of the panel. */
  bubble: string;
  /** Optional stat card shown on the left edge of the panel. */
  stat?: HeroStat;
  /** Label of the main (green) button. */
  primary?: string;
  secondary?: string;
  secondaryHref?: string;
  /** Extra paragraphs shown centred under the hero. */
  intro?: string[];
};

function HighlightTitle({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>;
  const [before, after] = title.split(highlight);
  return (
    <>
      {before}
      <span className="text-brand">{highlight}</span>
      {after}
    </>
  );
}

/** Shared hero for every page in the Product menu: copy left, green product panel right. */
export function ProductHero({
  title,
  highlight,
  description,
  note,
  image,
  imageAlt,
  photo,
  photoAlt = "",
  bubble,
  stat,
  primary,
  secondary = "Book a Demo",
  secondaryHref = "/book-a-demo",
  intro,
}: ProductHeroProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-white pt-28 pb-16 lg:pt-36 lg:pb-24">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          {/* copy */}
          <div className="flex min-w-0 flex-col items-start gap-6 text-left">
            <h1 className="!m-0 font-heading text-[32px]! leading-[1.15]! font-semibold tracking-[-0.025em] text-heading sm:text-[40px]! lg:text-[46px]!">
              <HighlightTitle title={title} highlight={highlight} />
            </h1>
            <p className="!m-0 max-w-[600px] text-base leading-relaxed text-body sm:text-[17px]">{description}</p>
            {note && <p className="!m-0 max-w-[600px] text-base leading-relaxed text-body sm:text-[17px]">{note}</p>}
            <CtaPair primary={primary} primaryHref={SIGNUP_URL} secondary={secondary} secondaryHref={secondaryHref} className="mt-2" />
          </div>

          {/* visual */}
          <div className="relative min-w-0 px-4 py-8 sm:px-10">
            {/* dashed orbit */}
            <div aria-hidden className="pointer-events-none absolute top-1/2 -right-2 size-[78%] -translate-y-1/2 rounded-full border-2 border-dashed border-brand/25" />
            <div aria-hidden className="pointer-events-none absolute top-[42%] -left-1 size-28 rounded-full border-2 border-dashed border-brand/25" />

            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#047857_0%,#059669_45%,#005c2b_100%)]">
              {photo ? (
                <>
                  <SiteImage
                    src={photo}
                    alt={photoAlt}
                    width={1280}
                    height={1024}
                    priority
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="!m-0 absolute inset-0 block !h-full !w-full object-cover"
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,transparent_45%,rgb(0_61_31/0.55)_100%)]" />
                  {/* dashboard pops up over the photo like an app window */}
                  <div className="absolute top-[50%] left-[40%] w-[88%] overflow-hidden rounded-tl-2xl border-t border-l border-white/60 bg-white shadow-[0_-16px_48px_rgb(0_0_0/0.35)]">
                    <div className="flex items-center gap-1.5 bg-[#f3f4f1] px-3 py-2">
                      <span className="size-2 rounded-full bg-[#ff5f57]" />
                      <span className="size-2 rounded-full bg-[#febc2e]" />
                      <span className="size-2 rounded-full bg-[#28c840]" />
                      <span className="ml-2 text-[10px] font-medium text-subtle">app.aigreentick.com</span>
                    </div>
                    <SiteImage
                      src={image}
                      alt={imageAlt}
                      width={1634}
                      height={794}
                      sizes="(min-width: 1024px) 560px, 90vw"
                      className="!m-0 block h-auto w-full"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div aria-hidden className="pointer-events-none absolute -top-1/2 left-1/3 h-[200%] w-24 rotate-[30deg] bg-white/10 blur-xl" />
                  <div aria-hidden className="pointer-events-none absolute -top-1/2 left-[55%] h-[200%] w-10 rotate-[30deg] bg-white/10 blur-md" />
                  <SiteImage
                    src={image}
                    alt={imageAlt}
                    width={1634}
                    height={794}
                    priority
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="!m-0 absolute top-[26%] left-[14%] block h-auto w-[130%] max-w-none rounded-tl-2xl border-t border-l border-white/40 shadow-[0_-12px_40px_rgb(0_0_0/0.25)]"
                  />
                </>
              )}
            </div>

            {/* floating: chat bubble */}
            <div className="absolute top-10 left-0 max-w-[220px] sm:top-12 rounded-2xl rounded-bl-sm border border-line bg-white px-4 py-3 text-left text-[13px] leading-snug text-heading shadow-float sm:left-4">
              {bubble}
              <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-subtle">
                10:42 <i className="fa-solid fa-check-double text-[#53bdeb]" aria-hidden />
              </span>
            </div>

            {/* floating: stat */}
            {stat && (
            <div className="absolute bottom-14 -left-1 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-float sm:left-0">
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-lg text-brand">
                <i className={stat.icon} aria-hidden />
              </span>
              <span className="flex flex-col text-left">
                <span className="font-heading text-xl font-semibold text-heading">{stat.value}</span>
                <span className="text-xs text-subtle">{stat.label}</span>
              </span>
            </div>
            )}

            {/* floating: WhatsApp */}
            <SiteImage
              src="/assets/img/hero/whatsapp-3d.svg"
              alt=""
              width={160}
              height={160}
              className="!m-0 absolute top-0 -right-2 size-16 drop-shadow-xl sm:size-20"
            />
          </div>
        </Container>
      </section>

      {intro && intro.length > 0 && (
        <section className="pb-6">
          <Container className="flex max-w-[900px] flex-col gap-4 text-center">
            {intro.map((p) => (
              <p key={p.slice(0, 24)} className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">
                {p}
              </p>
            ))}
          </Container>
        </section>
      )}
    </>
  );
}
