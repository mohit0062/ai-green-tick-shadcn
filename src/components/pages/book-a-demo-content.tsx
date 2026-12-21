// Generated from sastik-frontend/book-a-demo.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import { Button } from "@/components/ui/button";
import { LegacyCard, LegacyInput } from "@/components/legacy/legacy-ui";
import { type FaqItem } from "@/components/legacy/legacy-faq";
import { FaqSection } from "@/components/home/faq-section";
import { NiceSelect } from "@/components/legacy/nice-select";
import { DemoBookingForm } from "./demo-booking-form";

const ACCORDION_1: FaqItem[] = [
  {
    q: "How long does the demo take?",
    a: (
      <>
        <p>Our team will coordinate the demo duration and schedule with you.</p>
      </>
    ),
  },
  {
    q: "Is the product demo free?",
    a: (
      <>
        <p>Yes. You can request a product demonstration without purchasing a subscription.</p>
      </>
    ),
  },
  {
    q: "Do I need an existing WhatsApp Business API account?",
    a: (
      <>
        <p>No. You can explore AI GreenTick even if you haven&apos;t set up WhatsApp Business API yet.</p>
      </>
    ),
  },
  {
    q: "Can you help us migrate from another provider?",
    a: (
      <>
        <p>Yes. Our team can assist with migration, subject to WhatsApp and Meta requirements.</p>
      </>
    ),
  },
  {
    q: "Can the demo be customised for my business?",
    a: (
      <>
        <p>
          Yes. Share your business requirements in the form so our team can focus the walkthrough on the capabilities
          most relevant to you.
        </p>
      </>
    ),
  },
  {
    q: "What happens after I submit the form?",
    a: (
      <>
        <p>Our team will contact you to coordinate a suitable demo time.</p>
      </>
    ),
  },
];

export function BookADemoContent() {
  return (
    <div id="book-a-demo-page" className="demo-page">
      <section className="demo-hero">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-hero-grid">
              <div className="demo-hero-copy">
                {" "}
                <span className="demo-pill-badge">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Personalised Product Walkthrough
                </span>{" "}
                <h1>See What Smarter WhatsApp Communication Looks Like.</h1>{" "}
                <p className="demo-hero-lead">
                  A personalised walkthrough of AI GreenTick, built around your business.
                </p>{" "}
                <p>
                  Discover how you can manage customer conversations, launch WhatsApp campaigns, automate enquiries and
                  bring your customer communication into one organised platform.
                </p>{" "}
                <p>
                  Whether you&apos;re exploring WhatsApp Business API for the first time or looking to move from another
                  provider, our team will help you understand how AI GreenTick fits your business.
                </p>{" "}
                <p className="demo-hero-cta-line">Book your personalised demo today.</p>
                <div className="demo-hero-highlights">
                  <div className="demo-hero-highlight">
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> Free Product Walkthrough
                  </div>
                  <div className="demo-hero-highlight">
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> Tailored to Your Goals
                  </div>
                  <div className="demo-hero-highlight">
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> API &amp; Migration Guidance
                  </div>
                  <div className="demo-hero-highlight">
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i> No Setup Assistance Fee
                  </div>{" "}
                </div>{" "}
              </div>
              <div id="demo-form" className="demo-form-card">
                <div className="demo-form-header">
                  {" "}
                  <h2>Let&apos;s Understand Your Business</h2>{" "}
                  <p>Get in touch with our team to schedule your personalised product walkthrough.</p>{" "}
                </div>
                <DemoBookingForm />{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-section-header">
              {" "}
              <h2>What Will You See in Your AI GreenTick Demo?</h2>{" "}
              <p>A practical walkthrough of the tools that help businesses manage their WhatsApp communication.</p>{" "}
            </div>
            <div className="demo-bento-grid">
              <LegacyCard className="demo-bento-card">
                {" "}
                <span className="demo-icon-box">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                </span>{" "}
                <h3>WhatsApp Business API</h3>{" "}
                <p>Understand account setup, number connection, verification and migration support.</p>
              </LegacyCard>
              <LegacyCard className="demo-bento-card">
                {" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
                </span>{" "}
                <h3>Campaigns &amp; Broadcasts</h3>{" "}
                <p>Explore how to organise customer lists, create campaigns and communicate with your audience.</p>
              </LegacyCard>
              <LegacyCard className="demo-bento-card">
                {" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-inbox" aria-hidden="true"></i>
                </span>{" "}
                <h3>Shared Team Inbox</h3>{" "}
                <p>See how your team can manage customer conversations from one workspace.</p>
              </LegacyCard>
              <LegacyCard className="demo-bento-card">
                {" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-robot" aria-hidden="true"></i>
                </span>{" "}
                <h3>Chatbot &amp; Automation</h3>{" "}
                <p>
                  Discover visual flow building, conditional automation, AI-generated responses and human-agent
                  handover.
                </p>
              </LegacyCard>
              <LegacyCard className="demo-bento-card">
                {" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-address-book" aria-hidden="true"></i>
                </span>{" "}
                <h3>Contacts &amp; Customer Management</h3>{" "}
                <p>Explore how contact information, tags and customer data can support organised communication.</p>
              </LegacyCard>
              <LegacyCard className="demo-bento-card">
                {" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-chart-line" aria-hidden="true"></i>
                </span>{" "}
                <h3>Integrations &amp; Analytics</h3>{" "}
                <p>Understand how connected tools and reporting can fit into your business workflows.</p>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section demo-section--soft">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-section-header">
              {" "}
              <h2>A Demo That Starts With Your Business Goals.</h2>{" "}
              <p>
                Every business uses WhatsApp differently. Your demo should reflect what you&apos;re actually trying to
                solve.
              </p>{" "}
            </div>
            <div className="demo-goals-grid">
              <LegacyCard className="demo-goal-card">
                {" "}
                <h3>For Marketing Teams</h3> <p>Explore campaigns, broadcasts and customer engagement workflows.</p>{" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                </span>
              </LegacyCard>
              <LegacyCard className="demo-goal-card">
                {" "}
                <h3>For Sales Teams</h3>{" "}
                <p>See how automated conversations and organised customer interactions can support lead management.</p>{" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-handshake" aria-hidden="true"></i>
                </span>
              </LegacyCard>
              <LegacyCard className="demo-goal-card">
                {" "}
                <h3>For Customer Support Teams</h3>{" "}
                <p>Discover shared inbox management, chatbot automation and human handover.</p>{" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
              </LegacyCard>
              <LegacyCard className="demo-goal-card">
                {" "}
                <h3>For Business Owners</h3>{" "}
                <p>Get an overview of how AI GreenTick brings your WhatsApp communication tools together.</p>{" "}
                <span className="demo-icon-box">
                  <i className="fa-solid fa-building" aria-hidden="true"></i>
                </span>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-migration-box">
              <div className="demo-migration-copy">
                {" "}
                <h2>Already Using Another WhatsApp API Provider?</h2>{" "}
                <p className="demo-migration-lead">You don&apos;t necessarily need to start from scratch.</p>{" "}
                <p>
                  If you&apos;re considering switching providers, our team can walk you through the migration process,
                  number requirements and onboarding steps, subject to WhatsApp and Meta requirements.
                </p>{" "}
              </div>
              <div className="demo-migration-action">
                {" "}
                <Button
                  variant="fintech"
                  size="fintech"
                  className="shrink gap-0 thm-btn fintech-btn"
                  nativeButton={false}
                  render={<a href="#demo-form" />}
                >
                  Talk to Our Team
                </Button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section className="demo-section demo-section--soft">
        <div className="container mxw-1330">
          <div className="plr-20">
            <div className="demo-section-header">
              {" "}
              <h2>Why Explore AI GreenTick?</h2>{" "}
            </div>
            <div className="demo-why-grid">
              <div className="demo-why-item">
                {" "}
                <span className="demo-why-check">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>{" "}
                <p>One platform for WhatsApp communication and engagement.</p>{" "}
              </div>
              <div className="demo-why-item">
                {" "}
                <span className="demo-why-check">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>{" "}
                <p>Visual chatbot and workflow builder.</p>{" "}
              </div>
              <div className="demo-why-item">
                {" "}
                <span className="demo-why-check">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>{" "}
                <p>AI-generated customer responses.</p>{" "}
              </div>
              <div className="demo-why-item">
                {" "}
                <span className="demo-why-check">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>{" "}
                <p>Campaigns and broadcast management.</p>{" "}
              </div>
              <div className="demo-why-item">
                {" "}
                <span className="demo-why-check">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>{" "}
                <p>Shared team inbox for customer conversations.</p>{" "}
              </div>
              <div className="demo-why-item">
                {" "}
                <span className="demo-why-check">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>{" "}
                <p>Assistance with onboarding and migration, without a separate setup assistance fee.</p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <FaqSection items={ACCORDION_1} />
      <CtaSection
        id="book-cta"
        title="Ready to See AI GreenTick in Action?"
        paragraphs={["Discover a smarter way to manage customer conversations, automate communication and grow your business on WhatsApp."]}
        primary={{ label: "Book Your Personalised Demo", href: "#demo-form" }}
        secondary={{ label: "Start Free Trial", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
      />{" "}
    </div>
  );
}
