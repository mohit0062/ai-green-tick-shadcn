import "@/components/legacy/legacy-overrides.css";
import "@/components/home/home-original.css";
import "@/components/home/home-overrides.css";

import { HomeEffects } from "@/components/home/home-effects";
import { HeroSection } from "@/components/home/hero-section";
import { DashboardSection } from "@/components/home/dashboard-section";
import { BrandSection } from "@/components/home/brand-section";
import { SolutionSection } from "@/components/home/solution-section";
import { FeatureSection } from "@/components/home/feature-section";
import { SecuritySection } from "@/components/home/security-section";
import { ProcessSection } from "@/components/home/process-section";
import { IndustrySection } from "@/components/home/industry-section";
import { JourneySection } from "@/components/home/journey-section";
import { StorySection } from "@/components/home/story-section";
import { PricingSection } from "@/components/home/pricing-section";
import { DemoSection } from "@/components/home/demo-section";
import { IntegrationsSection } from "@/components/home/integrations-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/shared/cta-section";
import type { Metadata } from "next";
import { seoFor } from "@/lib/cms/seo";

/** Home has no metadata of its own (the root layout supplies it). This only applies a saved SEO override. */
export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/", {});
}
import { TransactionSection } from "@/components/home/transaction-section";
import { faqAnswer } from "@/components/home/faq-answer";
import { getSection } from "@/lib/cms/get-section";
import { HOME_DASHBOARD_DEFAULTS } from "@/cms/sections/home-dashboard";
import { HOME_PROCESS_DEFAULTS } from "@/cms/sections/home-process";
import { HOME_INDUSTRIES_DEFAULTS } from "@/cms/sections/home-industries";
import { HOME_JOURNEY_DEFAULTS } from "@/cms/sections/home-journey";
import { HOME_DEMO_DEFAULTS } from "@/cms/sections/home-demo";
import { HOME_STORIES_DEFAULTS } from "@/cms/sections/home-stories";
import { HOME_FAQ_DEFAULTS } from "@/cms/sections/home-faq";
import { HOME_CTA_DEFAULTS } from "@/cms/sections/home-cta";

/**
 * Home page — a 1:1 port of sastik-frontend/index.html.
 * Styles come from the original theme CSS (scoped to `.gt-home`), interactive
 * parts use shadcn/ui components (Button variants, Tabs, Carousel, Switch,
 * Card, Badge, Accordion, Avatar).
 */
export default async function HomePage() {
  // Sections that are client components cannot call getSection, so they are read here and passed in.
  const [dashboard, process, industries, journey, demo, stories, faq, cta] = await Promise.all([
    getSection("home.dashboard", HOME_DASHBOARD_DEFAULTS),
    getSection("home.process", HOME_PROCESS_DEFAULTS),
    getSection("home.industries", HOME_INDUSTRIES_DEFAULTS),
    getSection("home.journey", HOME_JOURNEY_DEFAULTS),
    getSection("home.demo", HOME_DEMO_DEFAULTS),
    getSection("home.stories", HOME_STORIES_DEFAULTS),
    getSection("home.faq", HOME_FAQ_DEFAULTS),
    getSection("home.cta", HOME_CTA_DEFAULTS),
  ]);
  return (
    <div className="gt-home fintech-saas">
      <div className="body_wrap">
        <div className="body-container m-auto mxw-1460">
          <div className="xb-line-pattern">
            <img src="/assets/img/shape/line-pattern.png" alt="" />
            <img src="/assets/img/shape/line-pattern.png" alt="" />
          </div>
          <div className="body-inner" style={{ backgroundColor: "#fff" }}>
            {/* layout.tsx already provides <main> */}
            <div>
              <HeroSection />
              <DashboardSection content={dashboard} />
              <BrandSection />
              <SolutionSection />
              <FeatureSection />
              <SecuritySection />
              <ProcessSection content={process} />
              <IndustrySection content={industries} />
              <JourneySection content={journey} />
              <DemoSection content={demo} />
              <IntegrationsSection />
              <StorySection content={stories} />
              <PricingSection />
              <FaqSection
                title={faq.title}
                image={faq.image}
                chatImage={faq.chatImage}
                items={faq.items.map((f) => ({ q: f.q, a: faqAnswer(f.a) }))}
              />
              <CtaSection
                eyebrow={cta.eyebrow}
                title={cta.title}
                paragraphs={cta.paragraphs.map((p) => p.text)}
                primary={{ label: cta.primaryLabel, href: cta.primaryHref }}
                secondary={{ label: cta.secondaryLabel, href: cta.secondaryHref }}
              />
              <TransactionSection />
            </div>
          </div>
        </div>
      </div>
      <HomeEffects />
    </div>
  );
}
