// Generated from sastik-frontend/product/whatsapp-api/index.html — markup ported to JSX with shadcn components.
// All text and pictures come from the CMS sections whatsapp-api.* (defaults = the original page).
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/legacy/legacy-ui";
import { LegacyFaq } from "@/components/legacy/legacy-faq";
import { ProductHero } from "@/components/site";
import { BenefitsSection, OnboardingSection, OpportunitySection, SetupSection, ToolsSection } from "./whatsapp-api/sections";
import type { ProductCtaData, ProductFaqData, ProductHeroData } from "@/cms/sections/product-shared";
import type {
  WapiBenefits,
  WapiComparison,
  WapiOnboarding,
  WapiOpportunity,
  WapiSetup,
  WapiTools,
} from "@/cms/sections/product-whatsapp-api";

export type WhatsAppApiData = {
  hero: ProductHeroData;
  opportunity: WapiOpportunity;
  benefits: WapiBenefits;
  comparison: WapiComparison;
  setup: WapiSetup;
  tools: WapiTools;
  onboarding: WapiOnboarding;
  faq: ProductFaqData;
  cta: ProductCtaData;
};

export function WhatsAppApiContent({ d }: { d: WhatsAppApiData }) {
  const { hero, comparison: cmp, cta } = d;
  return (
    <div id="api-product">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo={hero.photo}
        photoAlt={hero.photoAlt}
        image={hero.image}
        imageAlt={hero.imageAlt}
        bubble={hero.bubble}
        note={hero.note || undefined}
        highlight={hero.highlight || undefined}
        title={hero.title}
        description={hero.description}
        primary={hero.primary || undefined}
        secondary={hero.secondary}
        secondaryHref={hero.secondaryHref}
        stat={hero.statValue ? { icon: "fa-solid fa-circle-check", value: hero.statValue, label: hero.statLabel } : undefined}
        intro={hero.intro.map((p) => p.text)}
      />
      <OpportunitySection d={d.opportunity} />
      <BenefitsSection d={d.benefits} />
      <section id="comparison" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              {cmp.eyebrow && <Eyebrow className="api-eyebrow">{cmp.eyebrow}</Eyebrow>}
              <h2>{cmp.title}</h2>
              {cmp.text && <p>{cmp.text}</p>}
            </header>
            <div className="api-compare">
              <table aria-label="WhatsApp Business App and API comparison">
                <thead>
                  <tr>
                    <th scope="col">{cmp.appHeading}</th>
                    <th scope="col">{cmp.apiHeading}</th>
                  </tr>
                </thead>
                <tbody>
                  {cmp.rows.map((r, i) => (
                    <tr key={i}>
                      <td>{r.app}</td>
                      <td>{r.api}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="api-callout">
              <div>
                <h3>{cmp.calloutTitle}</h3>
                <p>{cmp.calloutText}</p>
              </div>
              <Button
                variant="fintech"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn"
                nativeButton={false}
                render={<Link href={cmp.calloutHref || "/contact"} />}
              >
                {cmp.calloutButton}
              </Button>
            </div>
          </div>
        </div>
      </section>
      <SetupSection d={d.setup} />
      <ToolsSection d={d.tools} />
      <OnboardingSection d={d.onboarding} />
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
