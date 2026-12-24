// Building blocks shared by the industry pages (Education, Healthcare, Restaurants, Agencies). Markup = the original pages; text comes from CMS sections.
import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { CtaSection } from "@/components/shared/cta-section";
import { signupHref } from "@/lib/cms/signup";
import type { CardsData, CtaData, FeaturesData, HeroData, InboxData } from "@/cms/sections/industry-fields";

/** shortcut: icons and decorative shapes stay in code, by card position (extra cards the owner adds reuse them in a loop). */
const pick = (list: string[], i: number) => list[i % list.length];

export function Block({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`ed-section ${className}`}>
      <div className="container mxw-1330">
        <div className="fs-education-wrapper plr-20">{children}</div>
      </div>
    </section>
  );
}

export function Heading({ pill, title }: { pill?: string; title: string }) {
  return (
    <div className="ed-section-heading">
      {pill ? <span className="ed-pill">{pill}</span> : null}
      <h2>{title}</h2>
    </div>
  );
}

export async function HeroButtons({ d }: { d: Pick<HeroData, "primaryLabel" | "primaryHref" | "secondaryLabel" | "secondaryHref"> }) {
  const primaryHref = await signupHref(d.primaryHref);
  return (
    <div className="ed-actions">
      <Button
        variant="fintech"
        size="fintech"
        className="shrink gap-0 thm-btn fintech-btn"
        nativeButton={false}
        render={<Link href={primaryHref} />}
      >
        {d.primaryLabel} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </Button>
      <Button
        variant="fintechOutline"
        size="fintech"
        className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
        nativeButton={false}
        render={<Link href={d.secondaryHref} />}
      >
        {d.secondaryLabel}
      </Button>
    </div>
  );
}

/** Hero with a picture and a floating chat bubble (Healthcare, Restaurants, Agencies). */
export function BubbleHero({ id, d }: { id: string; d: HeroData }) {
  return (
    <Block id={id} className="ed-hero">
      <div className="ed-hero-grid">
        <div className="ed-hero-copy">
          <span className="ed-pill">{d.pill}</span>
          <h1>{d.title}</h1>
          <p className="ed-lead">{d.lead}</p>
          <p className="">{d.body}</p>
          <HeroButtons d={d} />
          <p className="ed-note">{d.note}</p>
        </div>
        <figure className="hc-hero-art">
          <img src={d.image} width="1440" height="1080" fetchPriority="high" decoding="async" alt={d.alt} />
          <div className="hc-hero-message">
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            <div>
              <strong>{d.messageTitle}</strong>
              <small>{d.messageText}</small>
            </div>
          </div>
        </figure>
      </div>
    </Block>
  );
}

const Intro = ({ list }: { list: { text: string }[] }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="hc-intro">
        {p.text}
      </p>
    ))}
  </>
);

type Kind = "problem" | "hc" | "support";

/** Heading, intro, a grid of cards and a closing line. */
export function CardsBlock({
  id,
  className,
  d,
  kind,
  icons,
  gridClass,
  introStyle = "hc",
  summaryClass = "hc-summary",
}: {
  id: string;
  className?: string;
  d: CardsData;
  kind: Kind;
  icons: string[];
  gridClass?: string;
  introStyle?: "hc" | "copy" | "support";
  summaryClass?: string;
}) {
  const grid = kind === "problem" ? "ed-problem-grid" : kind === "support" ? "ed-support-grid" : `hc-card-grid${gridClass ? ` ${gridClass}` : ""}`;
  const card = kind === "problem" ? "ed-problem-card" : kind === "support" ? "ed-support-card" : "hc-card";
  return (
    <Block id={id} className={className}>
      <Heading pill={d.pill} title={d.title} />
      {d.intro.length === 0 ? null : introStyle === "hc" ? (
        <Intro list={d.intro} />
      ) : (
        <div className={introStyle === "copy" ? "ed-intro-copy" : "ed-support-intro"}>
          {d.intro.map((p, i) => (
            <p key={i} className="">
              {p.text}
            </p>
          ))}
        </div>
      )}
      <div className={grid}>
        {d.cards.map((c, i) => (
          <LegacyCard key={i} className={card}>
            {kind === "problem" ? (
              <>
                <h3>{c.title}</h3>
                <p className="">{c.text}</p>
                <span className={`ed-enquiry-icon ed-enquiry-icon--${pick(icons, i)}`} aria-hidden="true"></span>
              </>
            ) : (
              <>
                <span className="ed-icon">
                  <i className={`fa-solid fa-${pick(icons, i)}`} aria-hidden="true"></i>
                </span>
                <h3>{c.title}</h3>
                <p className="">{c.text}</p>
              </>
            )}
          </LegacyCard>
        ))}
      </div>
      {d.summary ? <p className={summaryClass}>{d.summary}</p> : null}
    </Block>
  );
}

/** Dashboard pictures: a .gif from the site's own feature folder gets its still .webp for reduced-motion visitors. */
function Shot({ src, alt, dims, motion }: { src: string; alt: string; dims?: [number, number]; motion: boolean }) {
  const w = dims?.[0];
  const h = dims?.[1];
  const img = <img src={src} width={w} height={h} loading="lazy" decoding={motion ? "async" : undefined} alt={alt} />;
  if (motion && src.startsWith("/assets/img/feature/") && src.endsWith(".gif")) {
    return (
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={src.replace(/\.gif$/, ".webp")} />
        {img}
      </picture>
    );
  }
  return img;
}

/** shortcut: picture sizes stay in code by card position; a replaced picture keeps the old size hint (CSS scales it). */
export function FeaturesBlock({
  id,
  className,
  d,
  dims,
  motion = true,
  summaryClass = "hc-summary",
}: {
  id: string;
  className?: string;
  d: FeaturesData;
  dims: [number, number][];
  motion?: boolean;
  summaryClass?: string;
}) {
  return (
    <Block id={id} className={className}>
      <Heading pill={d.pill} title={d.title} />
      <Intro list={d.intro} />
      <div className="ed-feature-grid">
        {d.cards.map((c, i) => (
          <LegacyCard key={i} className="ed-feature-card">
            <h3>{c.title}</h3>
            <p className="">{c.text}</p>
            <div className="ed-dashboard-stage">
              <Shot src={c.image} alt={c.alt} dims={dims[i]} motion={motion} />
            </div>
          </LegacyCard>
        ))}
      </div>
      {d.summary ? <p className={summaryClass}>{d.summary}</p> : null}
    </Block>
  );
}

/** Shared-inbox block: text and tick list on one side, a picture on the other. */
export function InboxBlock({
  id,
  className,
  d,
  variant,
}: {
  id: string;
  className?: string;
  d: InboxData;
  variant: "edu" | "hc";
}) {
  const dims = variant === "edu" ? { width: 1360, height: 894 } : { width: 1200, height: 720 };
  return (
    <Block id={id} className={className}>
      <Heading pill={d.pill} title={d.title} />
      <div className="ed-inbox-grid">
        <div>
          {d.paragraphs.map((p, i) => (
            <p key={i} className="">
              {p.text}
            </p>
          ))}
          <ul className="ed-check-list">
            {d.checks.map((c, i) => (
              <li key={i}>
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                {c.text}
              </li>
            ))}
          </ul>
          <p className="">{d.closing}</p>
        </div>
        {variant === "edu" ? (
          <figure className="ed-inbox-preview" style={{ minWidth: "0", margin: "0" }}>
            <img src={d.image} {...dims} loading="lazy" alt={d.alt} />
          </figure>
        ) : (
          <figure className="hc-inbox-art">
            <Shot src={d.image} alt={d.alt} dims={[dims.width, dims.height]} motion />
            <figcaption>{d.caption}</figcaption>
          </figure>
        )}
      </div>
    </Block>
  );
}

export function Cta({ d }: { d: CtaData }) {
  return (
    <CtaSection
      title={d.title}
      paragraphs={d.paragraphs.map((p) => p.text)}
      primary={{ label: d.primaryLabel, href: d.primaryHref }}
      secondary={{ label: d.secondaryLabel, href: d.secondaryHref }}
    />
  );
}
