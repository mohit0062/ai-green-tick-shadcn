// Generated from sastik-frontend/product/campaigns/index.html — markup ported to JSX with shadcn components.
// All text and pictures come from the CMS sections campaigns.* (defaults = the original page).
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { BroadcastFan } from "@/components/product/motion/broadcast-fan";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import { PhotoVisual } from "@/components/product/photo-visual";
import { Eyebrow, LegacyCard } from "@/components/legacy/legacy-ui";
import { LegacyFaq } from "@/components/legacy/legacy-faq";
import { FeatureShowcase, ProductHero } from "@/components/site";
import type { ProductCtaData, ProductFaqData, ProductHeroData } from "@/cms/sections/product-shared";
import type {
  CampaignsAudience,
  CampaignsJourney,
  CampaignsObjectives,
  CampaignsRelevance,
  CampaignsWorkspace,
} from "@/cms/sections/product-campaigns";

export type CampaignsData = {
  hero: ProductHeroData;
  audience: CampaignsAudience;
  objectives: CampaignsObjectives;
  workspace: CampaignsWorkspace;
  relevance: CampaignsRelevance;
  journey: CampaignsJourney;
  faq: ProductFaqData;
  cta: ProductCtaData;
};

const MOMENT_ICONS = ["fa-solid fa-store", "fa-solid fa-comments", "fa-solid fa-bag-shopping", "fa-solid fa-heart"];
const OBJECTIVE_ICONS = ["fa-solid fa-gift", "fa-solid fa-gem", "fa-solid fa-tag", "fa-solid fa-heart", "fa-solid fa-bullhorn"];
const WORKSPACE_LOOK = [
  { icon: "fa-solid fa-wand-magic-sparkles", width: 1412, height: 796 },
  { icon: "fa-solid fa-bullhorn", width: 1412, height: 796 },
  { icon: "fa-solid fa-file-circle-check", width: 1412, height: 796 },
  { icon: "fa-solid fa-comments", width: 1634, height: 794 },
];
const EXAMPLE_ICONS = ["fa-solid fa-shirt", "fa-solid fa-cart-shopping", "fa-solid fa-graduation-cap", "fa-solid fa-utensils"];
const TOOL_ICONS = ["fa-solid fa-inbox", "fa-solid fa-diagram-project", "fa-solid fa-address-book"];

/** The words "AI GreenTick pricing page" stay a link to /pricing, as on the original page. */
function faqAnswer(a: string) {
  const key = "AI GreenTick pricing page";
  const at = a.indexOf(key);
  if (at < 0) return <p>{a}</p>;
  return (
    <p>
      {a.slice(0, at)}
      <Link href="/pricing">{key}</Link>
      {a.slice(at + key.length)}
    </p>
  );
}

export function CampaignsContent({ d }: { d: CampaignsData }) {
  const { hero, audience, objectives, workspace, relevance, journey, cta } = d;
  return (
    <div id="api-product" className="campaigns-page">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo={hero.photo}
        photoAlt={hero.photoAlt}
        image={hero.image}
        imageAlt={hero.imageAlt}
        bubble={hero.bubble}
        note={hero.note || undefined}
        stat={hero.statValue ? { icon: "fa-solid fa-chart-line", value: hero.statValue, label: hero.statLabel } : undefined}
        highlight={hero.highlight || undefined}
        title={hero.title}
        description={hero.description}
        primary={hero.primary || undefined}
        secondary={hero.secondary}
        secondaryHref={hero.secondaryHref}
        intro={hero.intro.map((p) => p.text)}
      />
      <section id="audience" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <div className="api-opportunity-layout">
              <div className="api-intro">
                {" "}
                {audience.eyebrow && <Eyebrow className="api-eyebrow">{audience.eyebrow}</Eyebrow>}{" "}
                <h2>{audience.title}</h2>
                <div className="cmp-moment-grid">
                  {audience.moments.map((m, i) => (
                    <div key={i} className="cmp-moment-item">
                      {" "}
                      <span className="cmp-moment-icon">
                        <i className={MOMENT_ICONS[i % MOMENT_ICONS.length]} aria-hidden="true"></i>
                      </span>{" "}
                      <span>{m.text}</span>{" "}
                    </div>
                  ))}{" "}
                </div>{" "}
              </div>
              <div className="cmp-opp-card">
                <div className="cmp-opp-head">
                  {" "}
                  <strong>{audience.cardTitle}</strong> <span>{audience.cardBadge}</span>{" "}
                </div>
                <div className="cmp-opp-body">
                  {" "}
                  {audience.paragraphs.map((p, i) => (
                    <p key={i}>{p.text}</p>
                  ))}
                  <div className="cmp-opp-highlight">
                    {" "}
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>{" "}
                    <p>{audience.highlight}</p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="objectives" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro mx-auto! flex w-full max-w-[820px]! flex-col items-center text-center!">
              {objectives.eyebrow && <Eyebrow className="api-eyebrow">{objectives.eyebrow}</Eyebrow>}{" "}
              <h2>{objectives.title}</h2>{" "}
            </header>
            <div className="api-card-grid">
              {objectives.items.map((c, i) => (
                <LegacyCard key={i} className="api-card">
                  <PhotoVisual
                    className="mb-4"
                    ratio={i >= 3 ? "aspect-[16/9]" : undefined}
                    src={c.image}
                    alt={c.alt}
                    chip={c.chip}
                    chipIcon={OBJECTIVE_ICONS[i % OBJECTIVE_ICONS.length]}
                  />
                  {" "}
                  <h3>{c.title}</h3>{" "}
                  <p>{c.text}</p>
                </LegacyCard>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <FeatureShowcase
        layout="bento"
        id="workspace"
        eyebrow={workspace.eyebrow}
        eyebrowIcon="fa-solid fa-bullhorn"
        title={workspace.title}
        description={workspace.text || undefined}
        items={workspace.items.map((it, i) => ({
          icon: WORKSPACE_LOOK[i % WORKSPACE_LOOK.length].icon,
          title: it.title,
          text: it.text,
          image: it.image,
          alt: it.alt,
          width: WORKSPACE_LOOK[i % WORKSPACE_LOOK.length].width,
          height: WORKSPACE_LOOK[i % WORKSPACE_LOOK.length].height,
        }))}
      />
      <section id="relevance" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <div className="api-split">
              <header className="api-intro">
                {relevance.eyebrow && <Eyebrow className="api-eyebrow">{relevance.eyebrow}</Eyebrow>}{" "}
                <h2>{relevance.title}</h2>{" "}
                <p>{relevance.text}</p>{" "}
                <p>{relevance.text2}</p>{" "}
              </header>
              <div className="cmp-examples-card">
                <div className="cmp-examples-head">
                  {" "}
                  <h3>{relevance.cardTitle}</h3> <span>{relevance.cardBadge}</span>{" "}
                </div>
                <ul className="cmp-example-list">
                  {relevance.examples.map((e, i) => (
                    <li key={i} className="cmp-example-item">
                      {" "}
                      <span className="cmp-example-icon">
                        <i className={EXAMPLE_ICONS[i % EXAMPLE_ICONS.length]} aria-hidden="true"></i>
                      </span>
                      <div className="cmp-example-body">
                        {" "}
                        <strong>{e.title}</strong>{" "}
                        <p>{e.text}</p>{" "}
                      </div>{" "}
                    </li>
                  ))}{" "}
                </ul>{" "}
              </div>{" "}
            </div>
            <div className="cmp-relevance-callout">
              {" "}
              <span className="cmp-callout-icon">
                <i className="fa-solid fa-bullseye" aria-hidden="true"></i>
              </span>
              <div>
                {" "}
                <p>{relevance.calloutOne}</p>{" "}
                <p>{relevance.calloutTwo}</p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="journey" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              {journey.eyebrow && <Eyebrow className="api-eyebrow">{journey.eyebrow}</Eyebrow>}{" "}
              <h2>{journey.title}</h2>{" "}
              {journey.text && <p>{journey.text}</p>}{" "}
            </header>
            <BroadcastFan className="mb-10 text-left" />
            <ol className="api-steps campaigns-steps">
              {journey.steps.map((s, i) => (
                <li key={i}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span> <h3>{s.title}</h3>{" "}
                  <p>{s.text}</p>{" "}
                </li>
              ))}
            </ol>
            <div className="cmp-tools-wrap">
              <div className="cmp-tools-head">
                {" "}
                <h3>{journey.toolsTitle}</h3> <span>{journey.toolsBadge}</span>{" "}
              </div>
              <div className="cmp-tools-grid">
                {" "}
                {journey.tools.map((t, i) => {
                  const inner = (
                    <>
                      <div className="cmp-tool-top">
                        {" "}
                        <span className="api-icon">
                          <i className={TOOL_ICONS[i % TOOL_ICONS.length]} aria-hidden="true"></i>
                        </span>{" "}
                        {t.href && <i className="fa-solid fa-arrow-right cmp-tool-arrow" aria-hidden="true"></i>}{" "}
                      </div>{" "}
                      <h4>{t.title}</h4> <p>{t.text}</p>
                    </>
                  );
                  return t.href ? (
                    <Link key={i} className="cmp-tool-card" href={t.href}>
                      {inner}
                    </Link>
                  ) : (
                    <LegacyCard key={i} className="cmp-tool-card">
                      {inner}
                    </LegacyCard>
                  );
                })}{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <LegacyFaq className="faq pt-130" titleClassName="title wow fadeInUp" items={d.faq.items.map((f) => ({ q: f.q, a: faqAnswer(f.a) }))} />
      <CtaSection
        eyebrow={cta.eyebrow || undefined}
        title={cta.title}
        paragraphs={cta.paragraphs.map((p) => p.text)}
        primary={{ label: cta.primaryLabel, href: cta.primaryHref }}
        secondary={{ label: cta.secondaryLabel, href: cta.secondaryHref }}
        note={cta.note || undefined}
      />{" "}
    </div>
  );
}
