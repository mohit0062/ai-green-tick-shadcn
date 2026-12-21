// Generated from sastik-frontend/product/chatbot/index.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";
import { LegacyFaq, type FaqItem } from "@/components/legacy/legacy-faq";
import { ProductHero } from "@/components/site";
import { BuilderSection, ResponsesSection, TriggersSection, UseCasesSection } from "./chatbot/sections";

const FAQS: FaqItem[] = [
  {
    q: "Can I build a WhatsApp chatbot without coding?",
    a: (
      <>
        <p>
          Yes. AI GreenTick provides a drag-and-drop visual Flow Builder and predefined blocks to create automated
          chatbot workflows without manually coding each interaction.
        </p>
      </>
    ),
  },
  {
    q: "Does AI GreenTick support AI-generated chatbot responses?",
    a: (
      <>
        <p>
          Yes. AI GreenTick combines AI-generated responses with structured chatbot automation to support more flexible
          customer conversations.
        </p>
      </>
    ),
  },
  {
    q: "Can I create different conversation paths?",
    a: (
      <>
        <p>Yes. You can configure different conversation paths based on customer responses and defined conditions.</p>
      </>
    ),
  },
  {
    q: "Which WhatsApp message formats does the chatbot support?",
    a: (
      <>
        <p>
          The chatbot supports text, images, videos, documents, interactive buttons, list menus and user-input
          questions.
        </p>
      </>
    ),
  },
  {
    q: "How can I trigger a WhatsApp chatbot?",
    a: (
      <>
        <p>
          You can initiate automated journeys through keyword-based triggers, default replies to incoming messages and
          campaign-based triggers.
        </p>
      </>
    ),
  },
  {
    q: "Can the chatbot hand a conversation over to a human agent?",
    a: (
      <>
        <p>
          Yes. When a customer requests human assistance or an enquiry requires personal attention, the chatbot can hand
          over the conversation to your team.
        </p>
      </>
    ),
  },
];

export function ChatbotContent() {
  return (
    <div id="api-product" className="chatbot-page">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo="/assets/img/products/hero-chatbot.webp"
        photoAlt="Skincare brand owner relaxing with chai while the chatbot replies"
        image="/assets/img/dashboard/greentick-05-hero.webp"
        imageAlt="AI GreenTick Chatbot Manager with chatbot tools and templates"
        bubble="Hi! I can track your order, share prices or connect you to our team."
        stat={{ icon: "fa-solid fa-robot", value: "24/7", label: "Instant bot replies" }}
        highlight="AI automation"
        eyebrow="WhatsApp Chatbot Builder"
        title="WhatsApp chatbot builder & AI automation"
        description="Create intelligent WhatsApp chatbots that automate enquiries, guide customers through interactive journeys and answer questions with AI-generated responses."
        intro={[
          "Build your workflows visually, personalise conversation paths and bring your team into the conversation whenever human assistance is needed.",
        ]}
      />
      <section id="workspace" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>Build, automate and hand over conversations</h2>
            </header>
            <div className="api-card-grid chatbot-grid">
              <LegacyCard className="api-card">
                <h3>Visual Flow Builder</h3>
                <p>
                  Create chatbot workflows using drag-and-drop functionality and predefined blocks. Design multi-step
                  customer journeys without writing code.
                </p>
                <div className="api-media">
                  <img src="/assets/img/feature/agency-chatbot.webp" alt="Visual chatbot builder" loading="lazy" />
                </div>
              </LegacyCard>
              <LegacyCard className="api-card">
                <h3>Conditional Automation</h3>
                <p>
                  Build different conversation paths based on customer responses and configured conditions. Make every
                  interaction more relevant to the customer&apos;s requirements.
                </p>
                <div className="api-media">
                  <img src="/assets/img/feature/reference-bot.jpg" alt="Chatbot trigger options" loading="lazy" />
                </div>
              </LegacyCard>
              <LegacyCard className="api-card">
                <h3>AI-Powered Responses</h3>
                <p>
                  Go beyond predefined replies. Use AI-generated responses to address customer questions and support
                  more natural conversations.
                </p>
                <div className="api-media">
                  <img
                    src="/assets/img/feature/education-chatbot-detail.webp"
                    alt="Chatbot interaction blocks"
                    loading="lazy"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="api-card">
                <h3>Human Agent Handover</h3>
                <p>
                  Connect customers with your sales or support team when they request personal assistance or an enquiry
                  requires human attention.
                </p>
                <div className="api-media">
                  <img
                    src="/assets/img/feature/agency-inbox.webp"
                    alt="Shared Team Inbox assignment view"
                    loading="lazy"
                  />
                </div>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <BuilderSection />
      <ResponsesSection />
      <TriggersSection />
      <UseCasesSection />
      <section id="ecosystem" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>Connect your chatbot to AI GreenTick</h2>
              <p>
                AI GreenTick brings customer acquisition, automated interactions and human conversations together
                through one connected WhatsApp platform.
              </p>
            </header>
            <div className="api-card-grid">
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-plug" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/product/whatsapp-api">WhatsApp Business API</Link>
                </h3>
                <p>Connect your business number and establish your WhatsApp communication infrastructure.</p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/product/campaigns">Campaigns &amp; Broadcasts</Link>
                </h3>
                <p>Launch marketing campaigns and engage customers through WhatsApp.</p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-inbox" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/product/inbox">Shared Team Inbox</Link>
                </h3>
                <p>Manage conversations that require human assistance.</p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-address-book" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/#feature">Contacts &amp; CRM</Link>
                </h3>
                <p>Organise customer records, tags and attributes.</p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-link" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/#integrations">Integrations</Link>
                </h3>
                <p>Connect supported external business applications.</p>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <LegacyFaq className="faq api-section" titleClassName="title" items={FAQS} />
      <CtaSection
        title="Build your WhatsApp chatbot"
        paragraphs={["Automate enquiries, respond to customer questions and give your team more control over customer communication."]}
      />{" "}
    </div>
  );
}
