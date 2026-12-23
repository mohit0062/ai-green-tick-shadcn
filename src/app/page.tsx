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
import { TRIAL_URL } from "@/components/home/cta-buttons";
import { TransactionSection } from "@/components/home/transaction-section";

/**
 * Home page — a 1:1 port of sastik-frontend/index.html.
 * Styles come from the original theme CSS (scoped to `.gt-home`), interactive
 * parts use shadcn/ui components (Button variants, Tabs, Carousel, Switch,
 * Card, Badge, Accordion, Avatar).
 */
export default function HomePage() {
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
              <DashboardSection />
              <BrandSection />
              <SolutionSection />
              <FeatureSection />
              <SecuritySection />
              <ProcessSection />
              <IndustrySection />
              <JourneySection />
              <DemoSection />
              <IntegrationsSection />
              <StorySection />
              <PricingSection />
              <FaqSection />
              <CtaSection
                eyebrow="GET STARTED WITH AI GREENTICK"
                title="Bring Every WhatsApp Conversation Into One Place."
                paragraphs={[
                  "From campaigns and customer enquiries to chatbots and team communication, manage more of your customer journey with AI GreenTick.",
                  "Start building a more organised WhatsApp communication experience for your business.",
                ]}
                primary={{ label: "Get Started", href: TRIAL_URL }}
                secondary={{ label: "Book a Demo", href: "/book-a-demo" }}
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
