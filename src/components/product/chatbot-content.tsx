// Generated from sastik-frontend/product/chatbot/index.html — markup ported to JSX with shadcn components.
// All text and pictures come from the CMS sections chatbot.* (defaults = the original page).
import { CtaSection } from "@/components/shared/cta-section";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import Link from "next/link";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { LegacyFaq } from "@/components/legacy/legacy-faq";
import { ProductHero } from "@/components/site";
import { BuilderSection, ResponsesSection, TriggersSection, UseCasesSection } from "./chatbot/sections";
import type { ProductCtaData, ProductFaqData, ProductHeroData } from "@/cms/sections/product-shared";
import type {
  ChatbotBuilder,
  ChatbotEcosystem,
  ChatbotResponses,
  ChatbotTriggers,
  ChatbotUseCases,
  ChatbotWorkspace,
} from "@/cms/sections/product-chatbot";

export type ChatbotData = {
  hero: ProductHeroData;
  workspace: ChatbotWorkspace;
  builder: ChatbotBuilder;
  responses: ChatbotResponses;
  triggers: ChatbotTriggers;
  useCases: ChatbotUseCases;
  ecosystem: ChatbotEcosystem;
  faq: ProductFaqData;
  cta: ProductCtaData;
};

const ECOSYSTEM_ICONS = ["fa-solid fa-plug", "fa-solid fa-bullhorn", "fa-solid fa-inbox", "fa-solid fa-address-book", "fa-solid fa-link"];

export function ChatbotContent({ d }: { d: ChatbotData }) {
  const { hero, workspace, ecosystem, cta } = d;
  return (
    <div id="api-product" className="chatbot-page">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo={hero.photo}
        photoAlt={hero.photoAlt}
        image={hero.image}
        imageAlt={hero.imageAlt}
        bubble={hero.bubble}
        note={hero.note || undefined}
        stat={hero.statValue ? { icon: "fa-solid fa-robot", value: hero.statValue, label: hero.statLabel } : undefined}
        highlight={hero.highlight || undefined}
        title={hero.title}
        description={hero.description}
        primary={hero.primary || undefined}
        secondary={hero.secondary}
        secondaryHref={hero.secondaryHref}
        intro={hero.intro.map((p) => p.text)}
      />
      <section id="workspace" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>{workspace.title}</h2>
            </header>
            <div className="api-card-grid chatbot-grid">
              {workspace.items.map((c, i) => (
                <LegacyCard key={i} className="api-card">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <div className="api-media">
                    <img src={c.image} alt={c.alt} loading="lazy" />
                  </div>
                </LegacyCard>
              ))}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <BuilderSection d={d.builder} />
      <ResponsesSection d={d.responses} />
      <TriggersSection d={d.triggers} />
      <UseCasesSection d={d.useCases} />
      <section id="ecosystem" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>{ecosystem.title}</h2>
              <p>{ecosystem.text}</p>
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
              ))}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <LegacyFaq className="faq api-section" titleClassName="title" items={d.faq.items.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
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
