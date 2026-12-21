import { cn } from "@/lib/utils";
import { Container } from "./layout";
import { SiteImage } from "./site-image";
import { Eyebrow } from "./typography";

export type ShowcaseItem = {
  icon: string;
  title: string;
  text: string;
  /** Dashboard screenshot (cropped, ~16:9). */
  image: string;
  alt: string;
  width: number;
  height: number;
};

const TONES = [
  "from-[#e8f8ef] to-[#c9efd9] text-[#16a34a]",
  "from-[#eaf3ff] to-[#cfe3ff] text-[#2563eb]",
  "from-[#f1edff] to-[#ddd3ff] text-[#7c3aed]",
  "from-[#fff4e5] to-[#ffe0b8] text-[#f97316]",
];

/** Section heading + 2x2 grid of cards that each show a real dashboard screen. */
export function FeatureShowcase({
  id,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  items,
  tone = "mint",
  layout = "grid",
}: {
  id?: string;
  eyebrow: string;
  eyebrowIcon?: string;
  title: string;
  description?: string;
  items: ShowcaseItem[];
  tone?: "mint" | "white";
  /** "bento": cards of different widths (wide, narrow / narrow, wide). */
  layout?: "grid" | "bento";
}) {
  const bento = layout === "bento";
  // wide | narrow  /  narrow | wide
  const span = (i: number) => (bento ? ((i === 0 || i === 3) ? "lg:col-span-3" : "lg:col-span-2") : "");
  return (
    <section id={id} className={cn("relative overflow-hidden py-20 lg:py-28", tone === "mint" && "bg-mint-soft")}>
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
          <Eyebrow icon={eyebrowIcon} className="max-w-full whitespace-normal">
            {eyebrow}
          </Eyebrow>
          <h2 className="!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]">
            {title}
          </h2>
          {description && <p className="!m-0 text-base leading-relaxed text-body sm:text-[17px]">{description}</p>}
        </div>

        <div className={cn("grid gap-5 md:grid-cols-2", bento && "lg:grid-cols-5")}>
          {items.map((it, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <article
                key={it.title}
                className={cn("group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-card transition-all duration-300 hover:border-brand/40 hover:shadow-card-hover", span(i))}
              >
                <div className={cn("relative h-[230px] overflow-hidden bg-gradient-to-br pt-7 pl-7 sm:h-[280px] sm:pt-9 sm:pl-9", tone)}>
                  <div aria-hidden className="pointer-events-none absolute -top-16 -left-16 size-48 rounded-full bg-white/50 blur-2xl" />
                  <div className="relative h-full overflow-hidden rounded-tl-[14px] border-t border-l border-white bg-white shadow-[0_24px_48px_-20px_rgb(15_23_42/0.35)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:-translate-x-1">
                    <SiteImage
                      src={it.image}
                      alt={it.alt}
                      width={it.width}
                      height={it.height}
                      sizes="(min-width: 768px) 640px, 100vw"
                      className="!m-0 block h-auto w-[150%] max-w-none sm:w-[125%]"
                    />
                  </div>
                </div>
                <div className="flex gap-4 p-6 sm:p-7">
                  <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg", tone)}>
                    <i className={it.icon} aria-hidden />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="!m-0 font-heading text-lg font-semibold text-heading">{it.title}</h3>
                    <p className="!m-0 text-[15px] leading-relaxed text-body">{it.text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
