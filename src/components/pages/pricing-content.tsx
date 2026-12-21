// Generated from sastik-frontend/pricing.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow, LegacyCard } from "@/components/legacy/legacy-ui";
import { type FaqItem } from "@/components/legacy/legacy-faq";
import { FaqSection } from "@/components/home/faq-section";
import { PricingPlans } from "./pricing-plans";

const ACCORDION_1: FaqItem[] = [
  {
    q: "What is included in an AI GreenTick subscription?",
    a: (
      <>
        <p>
          Your subscription provides access to AI GreenTick platform capabilities according to your selected plan.
        </p>
      </>
    ),
  },
  {
    q: "Are WhatsApp messaging charges included in the subscription?",
    a: (
      <>
        <p>
          No. Platform subscription and WhatsApp messaging charges are billed separately. Messaging costs depend on the
          applicable category and recipient country.
        </p>
      </>
    ),
  },
  {
    q: "Can I use my existing WhatsApp Business number?",
    a: (
      <>
        <p>
          Yes. You may be able to connect your existing number, subject to WhatsApp and Meta eligibility requirements.
        </p>
      </>
    ),
  },
  {
    q: "Does AI GreenTick charge a setup fee?",
    a: (
      <>
        <p>
          There is no separate fee for setup assistance provided by the AI GreenTick team. Applicable platform
          subscription and messaging charges still apply.
        </p>
      </>
    ),
  },
  {
    q: "Can I migrate from another WhatsApp API provider?",
    a: (
      <>
        <p>Yes. Our team can assist with migration, subject to the applicable WhatsApp and Meta requirements.</p>
      </>
    ),
  },
  {
    q: "Can I change my subscription plan later?",
    a: (
      <>
        <p>
          You can contact our team to discuss upgrading or changing your subscription according to the applicable
          billing and plan terms.
        </p>
      </>
    ),
  },
  {
    q: "Do you offer monthly and yearly subscriptions?",
    a: (
      <>
        <p>Yes. AI GreenTick offers monthly and yearly billing options.</p>
      </>
    ),
  },
  {
    q: "Do you offer customised plans for larger businesses?",
    a: (
      <>
        <p>
          For higher messaging volumes, additional requirements or customised workflows, contact our sales team to
          discuss a suitable solution.
        </p>
      </>
    ),
  },
  {
    q: "Does AI GreenTick provide chatbot and AI automation?",
    a: (
      <>
        <p>
          AI GreenTick offers visual chatbot flows, conditional automation, AI-generated responses and human-agent
          handover. Availability and usage limits will depend on the applicable plan.
        </p>
      </>
    ),
  },
  {
    q: "How do I get started?",
    a: (
      <>
        <p>
          Choose a suitable subscription and start your onboarding process. You can also speak with our team for
          assistance with account setup and migration.
        </p>
      </>
    ),
  },
];

export function PricingContent() {
  return (
    <div id="api-product" className="pricing-page">
      <section className="breadcrumb pos-rel z-1 pb-65">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10 col-lg-10 col-md-10">
              <div className="breadcrumb--wrap text-center">
                {" "}
                <h1 className="breadcrumb--title xbFadeUpItem" data-animation-delay="0ms">
                  {" "}
                  <span className="pricing-title-line">WhatsApp Business</span>{" "}
                  <span className="pricing-title-line">
                    Pricing{" "}
                    <span className="xb-video" aria-hidden="true">
                      {" "}
                      <video loop muted playsInline autoPlay poster="/assets/img/hero/title-video-img.png">
                        {" "}
                        <source src="/assets/img/hero/hero-title-video.mp4" type="video/mp4" />{" "}
                      </video>{" "}
                    </span>{" "}
                    That Scales
                  </span>{" "}
                  <span className="pricing-title-line">With Your Ambitions</span>{" "}
                </h1>
                <div className="pricing-hero-copy">
                  <p>Everything you need to manage, automate and grow customer conversations on WhatsApp.</p>{" "}
                  <p>
                    From your first WhatsApp campaign to advanced customer engagement across teams, AI GreenTick brings
                    your business communication tools together in one platform.
                  </p>{" "}
                  <p>Choose a plan that fits your business today. Scale your communication as your business grows.</p>
                </div>
                <div className="api-actions">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
                  >
                    Start Free Trial
                  </Button>{" "}
                  <Button
                    variant="fintechOutline"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Talk to Sales
                  </Button>
                </div>{" "}
                <p className="pricing-hero-note">
                  No separate setup assistance fee. Get help with WhatsApp API onboarding, number verification and
                  migration.
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <div className="breadcrumb-shape">
          <div className="shape shape--1">
            <img src="/assets/img/shape/leftUp-shape01.png" alt="" />
          </div>
          <div className="shape shape--2">
            <img src="/assets/img/shape/rightUp-shape02.png" alt="" />
          </div>
          <div className="shape shape--3"></div>{" "}
        </div>{" "}
      </section>
      <section className="pricing pos-rel pt-125" id="pricing">
        <div className="container mxw-1330">
          <PricingPlans />{" "}
        </div>
        <div className="xb-dot-box">
          {" "}
          <span></span> <span></span>{" "}
        </div>{" "}
      </section>
      <section id="messaging-costs" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="api-inner">
            <header className="api-intro mx-auto text-center">
              <h2>Understand Your WhatsApp Messaging Costs</h2>
              <p>
                Your AI GreenTick subscription and WhatsApp messaging usage are separate components of your overall
                cost.
              </p>
            </header>
            <div className="api-card-grid">
              <LegacyCard className="api-card messaging-cost-card">
                <div>
                  <h3>Platform Subscription</h3>
                  <p>
                    Your monthly or yearly subscription gives you access to the AI GreenTick platform according to your
                    selected plan.
                  </p>
                </div>{" "}
                <img
                  className="messaging-cost-visual"
                  src="/assets/img/pricing/platform-subscription.png"
                  width="640"
                  height="426"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </LegacyCard>
              <LegacyCard className="api-card messaging-cost-card">
                <div>
                  <h3>Messaging Charges</h3>
                  <p>
                    Messaging is charged separately according to AI GreenTick&apos;s applicable messaging rates and
                    message categories.
                  </p>
                </div>{" "}
                <img
                  className="messaging-cost-visual"
                  src="/assets/img/pricing/messaging-charges.png"
                  width="640"
                  height="426"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </LegacyCard>
            </div>
            <div
              className="api-compare pricing-table"
              id="message-categories"
              role="region"
              aria-label="WhatsApp message categories"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Message category</th>
                    <th scope="col">What it is used for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Marketing</th>
                    <td>Promotions, offers, campaigns and product announcements</td>
                  </tr>
                  <tr>
                    <th scope="row">Utility</th>
                    <td>Order updates, delivery notifications and transactional messages</td>
                  </tr>
                  <tr>
                    <th scope="row">Authentication</th>
                    <td>OTPs and account verification</td>
                  </tr>
                  <tr>
                    <th scope="row">Service</th>
                    <td>Customer-initiated conversations and support replies</td>
                  </tr>
                </tbody>
              </table>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="custom-plans" className="api-section">
        <div className="container mxw-1330">
          <div className="api-inner">
            <div className="api-opportunity-layout custom-plans-panel">
              <header className="api-intro">
                {" "}
                <h2>Need More Than What&apos;s Included in Your Plan?</h2>
                <p>
                  As your business grows, your communication requirements may change. AI GreenTick can help you identify
                  the right configuration for your workflows, integrations and messaging requirements.
                </p>
                <div className="api-actions">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Talk to Our Sales Team
                  </Button>
                </div>{" "}
              </header>
              <div className="api-opportunity-cards">
                <LegacyCard className="api-opportunity-card">
                  <div className="api-icon">
                    <i className="fa-solid fa-chart-line" aria-hidden="true"></i>
                  </div>
                  <div>
                    <h3>Need higher usage limits?</h3>
                    <p>Discuss your expected messaging volume and operational requirements with our team.</p>
                  </div>
                </LegacyCard>
                <LegacyCard className="api-opportunity-card">
                  <div className="api-icon">
                    <i className="fa-solid fa-plug" aria-hidden="true"></i>
                  </div>
                  <div>
                    <h3>Need additional integrations?</h3>
                    <p>Explore how AI GreenTick can connect with your existing business tools.</p>
                  </div>
                </LegacyCard>
                <LegacyCard className="api-opportunity-card">
                  <div className="api-icon">
                    <i className="fa-solid fa-sliders" aria-hidden="true"></i>
                  </div>
                  <div>
                    <h3>Need a customised solution?</h3>
                    <p>Talk to our team about your business requirements.</p>
                  </div>
                </LegacyCard>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="setup" className="api-section">
        <div className="container mxw-1330">
          <div className="api-inner">
            <header className="api-intro">
              <h2>Get Started Without the Setup Hassle</h2>
              <p>Getting started with WhatsApp Business API doesn&apos;t have to be complicated.</p>
            </header>
            <ol className="api-steps pricing-setup-steps">
              <li>
                <div className="setup-step-number" aria-hidden="true">
                  01
                </div>
                <div className="setup-step-card">
                  {" "}
                  <span className="setup-step-icon" aria-hidden="true">
                    <i className="fa-solid fa-link"></i>
                  </span>{" "}
                  <h3>Connect your number</h3>{" "}
                  <p>Connect your existing WhatsApp Business number or explore a new number.</p>{" "}
                </div>{" "}
              </li>
              <li>
                <div className="setup-step-number" aria-hidden="true">
                  02
                </div>
                <div className="setup-step-card">
                  {" "}
                  <span className="setup-step-icon" aria-hidden="true">
                    <i className="fa-solid fa-user-check"></i>
                  </span>{" "}
                  <h3>Verify your business</h3> <p>Complete the required WhatsApp Business verification.</p>{" "}
                </div>{" "}
              </li>
              <li>
                <div className="setup-step-number" aria-hidden="true">
                  03
                </div>
                <div className="setup-step-card">
                  {" "}
                  <span className="setup-step-icon" aria-hidden="true">
                    <i className="fa-solid fa-gear"></i>
                  </span>{" "}
                  <h3>Configure your workflows</h3> <p>Configure your account and communication workflows.</p>{" "}
                </div>{" "}
              </li>
              <li>
                <div className="setup-step-number" aria-hidden="true">
                  04
                </div>
                <div className="setup-step-card">
                  {" "}
                  <span className="setup-step-icon" aria-hidden="true">
                    <i className="fa-solid fa-comments"></i>
                  </span>{" "}
                  <h3>Start conversations</h3> <p>Start managing customer conversations from AI GreenTick.</p>{" "}
                </div>{" "}
              </li>{" "}
            </ol>
            <div className="api-callout pricing-setup-callout">
              <div className="setup-migration">
                <div>
                  {" "}
                  <h3>Already using another WhatsApp API provider?</h3>{" "}
                  <p>Our team can assist with migration, subject to WhatsApp and Meta requirements.</p>{" "}
                  <p className="setup-fee">
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> No separate setup assistance fee.
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <Button
                variant="fintech"
                size="fintech"
                className="shrink gap-0 thm-btn fintech-btn"
                nativeButton={false}
                render={<a href="https://ai-greentick-dashboard-one.vercel.app/signup" />}
              >
                Start Your Setup
              </Button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <FaqSection items={ACCORDION_1} />
      <CtaSection
        title="Ready to Make Every WhatsApp Conversation Count?"
        paragraphs={[
          "Bring campaigns, customer conversations, automation and AI-powered engagement together with AI GreenTick.",
          "Start building a more connected customer communication experience for your business.",
        ]}
        note="AI GreenTick — One Platform for Smarter WhatsApp Communication."
      />{" "}
    </div>
  );
}
