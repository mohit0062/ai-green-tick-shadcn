// Generated from sastik-frontend/product/whatsapp-api/index.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import { PhotoVisual, PRODUCT_IMG } from "@/components/product/photo-visual";
import Link from "next/link";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow, LegacyCard } from "@/components/legacy/legacy-ui";
import { LegacyFaq, type FaqItem } from "@/components/legacy/legacy-faq";
import { ProductHero } from "@/components/site";
import { BenefitsSection, OnboardingSection, OpportunitySection, SetupSection, ToolsSection } from "./whatsapp-api/sections";

const FAQS: FaqItem[] = [
  {
    q: "What is WhatsApp Business API?",
    a: (
      <>
        <p>
          WhatsApp Business API, part of the WhatsApp Business Platform, allows businesses to connect WhatsApp messaging
          with software and business tools. It is designed to support business messaging at scale, integrations and
          structured customer communication.
        </p>
      </>
    ),
  },
  {
    q: "How do I get WhatsApp Business API for my business?",
    a: (
      <>
        <p>
          You can get started through AI GreenTick by creating an account and following the available onboarding
          process. You can complete the setup independently or request assistance from our team.
        </p>
      </>
    ),
  },
  {
    q: "Is AI GreenTick a WhatsApp Business API provider?",
    a: (
      <>
        <p>
          AI GreenTick provides a platform through which businesses can access and manage WhatsApp Business API
          functionality.
        </p>
      </>
    ),
  },
  {
    q: "What is the difference between WhatsApp Business App and WhatsApp Business API?",
    a: (
      <>
        <p>
          The WhatsApp Business App is primarily intended for businesses managing everyday conversations manually.
          WhatsApp Business API is designed to connect business messaging with software, integrations and more scalable
          communication workflows.
        </p>
      </>
    ),
  },
  {
    q: "Can I use my existing WhatsApp number with AI GreenTick?",
    a: (
      <>
        <p>
          Existing numbers may be eligible for onboarding or migration, depending on their current setup and applicable
          WhatsApp requirements. Our team can guide you through the available process.
        </p>
      </>
    ),
  },
  {
    q: "Can I migrate my WhatsApp API number from another provider?",
    a: (
      <>
        <p>
          Yes. AI GreenTick offers assistance with migrating existing numbers from other WhatsApp Business API
          providers, subject to Meta&apos;s eligibility and migration requirements.
        </p>
      </>
    ),
  },
  {
    q: "Can I create my WhatsApp Business API account myself?",
    a: (
      <>
        <p>
          Yes. AI GreenTick supports independent onboarding. If you prefer assistance, our team can guide you through
          account creation, number verification and setup.
        </p>
      </>
    ),
  },
  {
    q: "Do you charge separately for WhatsApp API setup assistance?",
    a: (
      <>
        <p>
          There is no separate charge for the setup assistance provided by our team. Applicable subscription and
          WhatsApp messaging charges should be considered separately.
        </p>
      </>
    ),
  },
  {
    q: "Can I send promotional messages using WhatsApp Business API?",
    a: (
      <>
        <p>
          Yes. The WhatsApp Business Platform supports approved marketing messages, promotional offers and other
          business communication, subject to customer opt-in, message template requirements and applicable policies.
        </p>
      </>
    ),
  },
  {
    q: "Can WhatsApp Business API be integrated with CRM and other business tools?",
    a: (
      <>
        <p>
          Yes. WhatsApp Business API can connect with compatible software and integrations. AI GreenTick also offers
          separate products for managing customer conversations, campaigns, automation and contacts.
        </p>
      </>
    ),
  },
  {
    q: "Is WhatsApp Business API free?",
    a: (
      <>
        <p>
          The overall cost depends on your platform subscription and applicable Meta messaging charges. Please refer to
          AI GreenTick&apos;s pricing page for the latest pricing information.
        </p>
      </>
    ),
  },
];

export function WhatsAppApiContent() {
  return (
    <div id="api-product">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo="/assets/img/products/hero-whatsapp-api.webp"
        photoAlt="Business owner checking WhatsApp in his office"
        image="/assets/img/dashboard/greentick-waba-hero.webp"
        imageAlt="AI GreenTick WABA Manager with connected WhatsApp Business Accounts"
        bubble="Your WhatsApp Business API is live. Start messaging customers!"
        note="Set up independently or let our team guide you, including migration from another provider. No separate setup fee."
        highlight="WhatsApp Business API"
        eyebrow="WhatsApp Business API Platform"
        title="WhatsApp Business API to connect, communicate & grow"
        description="Your customers are already on WhatsApp. Now give your business the infrastructure to connect with them at scale."
        primary="Get Started"
        secondary="Speak to Our Team"
        secondaryHref="/contact"
      />
      <OpportunitySection />
      <BenefitsSection />
      <section id="comparison" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <Eyebrow className="api-eyebrow">CHOOSE THE RIGHT SOLUTION FOR YOUR BUSINESS</Eyebrow>
              <h2>WhatsApp Business App or WhatsApp Business API? Know the Difference.</h2>
              <p>Both help businesses communicate with customers, but they serve different requirements.</p>
            </header>
            <div className="api-compare">
              <table aria-label="WhatsApp Business App and API comparison">
                <thead>
                  <tr>
                    <th scope="col">WhatsApp Business App</th>
                    <th scope="col">WhatsApp Business API</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Primarily designed for small-scale, manual customer communication</td>
                    <td>Designed for businesses needing scalable messaging</td>
                  </tr>
                  <tr>
                    <td>Conversations managed through the application</td>
                    <td>Messaging managed through connected business software</td>
                  </tr>
                  <tr>
                    <td>Basic business communication tools</td>
                    <td>Supports advanced workflows through connected platforms</td>
                  </tr>
                  <tr>
                    <td>Limited integration possibilities</td>
                    <td>Can integrate with compatible CRM and business applications</td>
                  </tr>
                  <tr>
                    <td>More limited team collaboration</td>
                    <td>Can support multiple team members through connected software</td>
                  </tr>
                  <tr>
                    <td>Primarily suited to individual customer interactions</td>
                    <td>Designed for structured business messaging at scale</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="api-callout">
              <div>
                <h3>Ready to Move Beyond Manual Business Messaging?</h3>
                <p>
                  Get started with WhatsApp Business API through AI GreenTick and build a more connected approach to
                  customer communication.
                </p>
              </div>
              <Button
                variant="fintech"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn"
                nativeButton={false}
                render={<Link href="/contact" />}
              >
                Get Started with AI GreenTick
              </Button>
            </div>
          </div>
        </div>
      </section>
      <SetupSection />
      <ToolsSection />
      <OnboardingSection />
      <LegacyFaq className="faq api-section" titleClassName="title" items={FAQS} />
      <CtaSection
        eyebrow="TAKE YOUR BUSINESS COMMUNICATION FURTHER"
        title="Your Business Is Ready for WhatsApp. Let's Get You Connected."
        paragraphs={[
          "Whether you're starting with WhatsApp Business API for the first time or considering a switch from another provider, AI GreenTick gives you a flexible way to get started.",
          "Set up independently, get help from our team and build a stronger foundation for business communication.",
        ]}
        primary={{ label: "Get Started", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
        secondary={{ label: "Speak to Our Team", href: "/contact" }}
        note="AI GreenTick – A Better Way to Get Your Business on WhatsApp."
      />{" "}
    </div>
  );
}
