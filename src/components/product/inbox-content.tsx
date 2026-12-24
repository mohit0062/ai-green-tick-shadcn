// Generated from sastik-frontend/product/inbox/index.html — markup ported to JSX with shadcn components.
// All text and pictures come from the CMS sections inbox.* (defaults = the original page).
import { CtaSection } from "@/components/shared/cta-section";
import { PhotoVisual } from "@/components/product/photo-visual";
import Link from "next/link";
import { InboxRouting } from "@/components/product/motion/inbox-routing";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { LegacyFaq } from "@/components/legacy/legacy-faq";
import { Container, Eyebrow as SiteEyebrow, JourneySteps, ProductHero } from "@/components/site";
import { ProblemSection, ValueSection } from "./inbox/sections";
import type { ProductCtaData, ProductFaqData, ProductHeroData } from "@/cms/sections/product-shared";
import type {
  InboxEcosystem,
  InboxIndustries,
  InboxProblem,
  InboxValue,
  InboxWorkflow,
  InboxWorkspace,
} from "@/cms/sections/product-inbox";

export type InboxData = {
  hero: ProductHeroData;
  problem: InboxProblem;
  value: InboxValue;
  workspace: InboxWorkspace;
  workflow: InboxWorkflow;
  industries: InboxIndustries;
  ecosystem: InboxEcosystem;
  faq: ProductFaqData;
  cta: ProductCtaData;
};

const STEP_ICONS = ["fa-light fa-message-lines", "fa-light fa-eye", "fa-light fa-user-check", "fa-light fa-address-card", "fa-light fa-chart-mixed"];
const INDUSTRY_ICONS = ["fa-solid fa-box", "fa-solid fa-graduation-cap", "fa-solid fa-calendar-check", "fa-solid fa-bed", "fa-solid fa-house", "fa-solid fa-user-check"];
const ECOSYSTEM_ICONS = ["fa-solid fa-plug", "fa-solid fa-bullhorn", "fa-solid fa-diagram-project", "fa-solid fa-address-book", "fa-solid fa-store"];

export function InboxContent({ d }: { d: InboxData }) {
  const { hero, workspace, workflow, industries, ecosystem, cta } = d;
  return (
    <div id="api-product" className="inbox-page">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo={hero.photo}
        photoAlt={hero.photoAlt}
        image={hero.image}
        imageAlt={hero.imageAlt}
        bubble={hero.bubble}
        note={hero.note || undefined}
        stat={hero.statValue ? { icon: "fa-solid fa-user-check", value: hero.statValue, label: hero.statLabel } : undefined}
        highlight={hero.highlight || undefined}
        title={hero.title}
        description={hero.description}
        primary={hero.primary || undefined}
        secondary={hero.secondary}
        secondaryHref={hero.secondaryHref}
        intro={hero.intro.map((p) => p.text)}
      />
      <ProblemSection d={d.problem} />
      <ValueSection d={d.value} />
      <section id="workspace" className="api-section api-mint">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>{workspace.title}</h2>
              <p>{workspace.text}</p>
            </header>
            <InboxRouting className="mb-8 text-left" />
            <div className="api-card-grid">
              {workspace.items.map((c, i) => (
                <LegacyCard key={i} className="api-card">
                  <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </LegacyCard>
              ))}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="workflow" className="py-20 lg:py-28">
        <Container className="flex flex-col gap-12">
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
            {workflow.eyebrow && <SiteEyebrow icon="fa-solid fa-route">{workflow.eyebrow}</SiteEyebrow>}
            <h2 className="!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]">
              {workflow.title}
            </h2>
            {workflow.text && <p className="!m-0 text-base leading-relaxed text-body sm:text-lg">{workflow.text}</p>}
          </div>
          <JourneySteps
            framed
            steps={workflow.steps.map((s, i) => ({
              icon: STEP_ICONS[i % STEP_ICONS.length],
              title: s.title,
              text: s.text,
              image: s.image,
              alt: s.alt,
              width: 1650,
              height: 990,
            }))}
          />
        </Container>
      </section>
      <section id="industries" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              {" "}
              <h2>{industries.title}</h2>{" "}
              <p>{industries.text}</p>{" "}
            </header>
            <div className="api-card-grid">
              {industries.items.map((c, i) => (
                <LegacyCard key={i} className="api-card">
                  <PhotoVisual className="mb-4" src={c.image} alt={c.alt} chip={c.chip} chipIcon={INDUSTRY_ICONS[i % INDUSTRY_ICONS.length]} />
                  <h3>{c.title}</h3>{" "}
                  <p>{c.text}</p>
                </LegacyCard>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="ecosystem" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>{ecosystem.title}</h2>
              <p>{ecosystem.text}</p>{" "}
              {ecosystem.text2 && <p>{ecosystem.text2}</p>}
            </header>
            <div className="api-card-grid">
              {ecosystem.items.map((c, i) => (
                <LegacyCard key={i} className="api-card">
                  <span className="api-icon">
                    <i className={ECOSYSTEM_ICONS[i % ECOSYSTEM_ICONS.length]} aria-hidden="true"></i>
                  </span>
                  <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                  <p>{c.text}</p>
                </LegacyCard>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <CtaSection
        eyebrow={cta.eyebrow || undefined}
        title={cta.title}
        paragraphs={cta.paragraphs.map((p) => p.text)}
        primary={{ label: cta.primaryLabel, href: cta.primaryHref }}
        secondary={{ label: cta.secondaryLabel, href: cta.secondaryHref }}
        note={cta.note || undefined}
      />
      <LegacyFaq className="faq api-section" titleClassName="title" items={d.faq.items.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />{" "}
    </div>
  );
}
