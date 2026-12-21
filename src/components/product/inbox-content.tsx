// Generated from sastik-frontend/product/inbox/index.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import { PhotoVisual, PRODUCT_IMG } from "@/components/product/photo-visual";
import Link from "next/link";
import { InboxRouting } from "@/components/product/motion/inbox-routing";
import { ScrollReveal } from "@/components/product/motion/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow, LegacyCard } from "@/components/legacy/legacy-ui";
import { LegacyFaq, type FaqItem } from "@/components/legacy/legacy-faq";
import { Container, Eyebrow as SiteEyebrow, JourneySteps, ProductHero } from "@/components/site";
import { ProblemSection, ValueSection } from "./inbox/sections";

const FAQS: FaqItem[] = [
  {
    q: "What is a WhatsApp Shared Inbox?",
    a: (
      <>
        <p>
          A WhatsApp Shared Inbox is a central workspace where multiple authorised team members can access and manage
          customer conversations connected to a business&apos;s WhatsApp Business API number. It allows businesses to
          coordinate communication without depending on one person&apos;s device.
        </p>
      </>
    ),
  },
  {
    q: "How does a WhatsApp Team Inbox work?",
    a: (
      <>
        <p>
          When a customer sends a message to your connected WhatsApp Business number, the conversation appears in the
          shared inbox. Team members can access the conversation and, where supported, assign it to the appropriate
          agent for handling.
        </p>
      </>
    ),
  },
  {
    q: "Can multiple agents manage the same WhatsApp number?",
    a: (
      <>
        <p>
          Yes. A shared inbox enables multiple authorised team members to manage conversations associated with one
          connected WhatsApp Business API number.
        </p>
      </>
    ),
  },
  {
    q: "Can I assign customer conversations to different agents?",
    a: (
      <>
        <p>
          AI GreenTick&apos;s shared inbox is designed to support team-based conversation management. Agent assignment
          helps businesses establish responsibility for customer enquiries. The available assignment options depend on
          the configured product capabilities.
        </p>
      </>
    ),
  },
  {
    q: "Is a shared inbox useful for both sales and customer support?",
    a: (
      <>
        <p>
          Absolutely. Sales teams can manage prospective customer enquiries and purchase conversations, while support
          teams can handle service requests and existing customer queries. Both can work from a common communication
          workspace.
        </p>
      </>
    ),
  },
  {
    q: "Can I manage customer contacts from the shared inbox?",
    a: (
      <>
        <p>
          AI GreenTick includes Contacts &amp; CRM capabilities that help businesses organise customer information.
          Contact records, tags and attributes can support a more structured customer communication workflow.
        </p>
      </>
    ),
  },
  {
    q: "Can I automate WhatsApp replies while using the shared inbox?",
    a: (
      <>
        <p>
          AI GreenTick also offers Chatbot &amp; Flow Builder capabilities. These can support automated interactions
          alongside conversations managed by your team, depending on the configured workflow.
        </p>
      </>
    ),
  },
  {
    q: "Do I need WhatsApp Business API to use AI GreenTick's Shared Inbox?",
    a: (
      <>
        <p>
          AI GreenTick&apos;s shared inbox is designed to work with a connected WhatsApp Business API account. You can
          set up your WhatsApp Business API account independently or seek assistance from the AI GreenTick team.
        </p>
      </>
    ),
  },
  {
    q: "What is the difference between the WhatsApp Business App and a WhatsApp Shared Inbox?",
    a: (
      <>
        <p>
          The WhatsApp Business App is primarily designed for businesses managing communication through the app. A
          shared inbox connected to the WhatsApp Business Platform provides a more structured environment for multiple
          team members to access and manage customer conversations.
        </p>
      </>
    ),
  },
  {
    q: "Can I use AI GreenTick for both WhatsApp marketing and customer support?",
    a: (
      <>
        <p>
          Yes. AI GreenTick brings together Campaigns &amp; Broadcasts and Shared Inbox capabilities, allowing
          businesses to manage outbound marketing communication as well as incoming customer conversations from the same
          platform.
        </p>
      </>
    ),
  },
];

export function InboxContent() {
  return (
    <div id="api-product" className="inbox-page">
      <ScrollReveal root="#api-product" />
      <ProductHero
        photo="/assets/img/products/hero-inbox.webp"
        photoAlt="Two support teammates handling customer chats together"
        image="/assets/img/dashboard/greentick-04-hero.webp"
        imageAlt="AI GreenTick shared team inbox with assigned customer conversations"
        bubble="Hi! I need help with my order. Can someone assist?"
        stat={{ icon: "fa-solid fa-user-check", value: "Priya M.", label: "Assigned agent" }}
        highlight="One workspace."
        eyebrow="WhatsApp Team Inbox"
        title="Every customer conversation. One workspace."
        description="AI GreenTick's WhatsApp Shared Inbox brings customer conversations into one central workspace, giving your sales and support teams the visibility they need to take ownership and keep conversations moving."
        intro={[
          "Your customers message your business. Your team needs to be ready to respond. No more depending on one person's phone. No more losing track of who is handling what. Just a more organised way to manage customer communication.",
        ]}
      />
      <ProblemSection />
      <ValueSection />
      <section id="workspace" className="api-section api-mint">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>Everything Your Team Needs to Stay on Top of Customer Conversations.</h2>
              <p>
                A shared inbox should do more than display messages. It should help your team decide what to handle, who
                should handle it and how to move the conversation forward.
              </p>
            </header>
            <InboxRouting className="mb-8 text-left" />
            <div className="api-card-grid">
              <LegacyCard className="api-card">
                <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">01</span>
                <h3>Shared WhatsApp Inbox</h3>
                <p>
                  See customer conversations in one central workspace. Give your team a common place to access and
                  manage incoming WhatsApp enquiries.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">02</span>
                <h3>Agent Assignment</h3>
                <p>
                  Put conversations in the hands of the right people. Assign enquiries to individual team members and
                  establish clear ownership across your sales and support operations. Assignment options depend on your
                  configuration.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">03</span>
                <h3>Team-Based Access</h3>
                <p>
                  Bring multiple team members into the same customer communication environment. Manage access through
                  the relevant team and agent structure.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">04</span>
                <h3>Customer Information &amp; Contact Organisation</h3>
                <p>
                  Keep customer details connected to your communication workflow. Available contact organisation tools
                  can help your team find relevant customer information.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">05</span>
                <h3>Conversation Management</h3>
                <p>
                  Keep track of customer interactions and manage conversations as they progress. Give your team a more
                  structured way to handle ongoing enquiries and customer requests.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="mb-1 block font-heading text-sm font-bold tracking-[0.12em] text-brand">06</span>
                <h3>Connected Chatbot Workflows</h3>
                <p>
                  Bring automation into your customer communication journey. Connect your inbox experience with AI
                  GreenTick&apos;s Chatbot &amp; Flow Builder to support automated interactions alongside team-managed
                  conversations.
                </p>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="workflow" className="py-20 lg:py-28">
        <Container className="flex flex-col gap-12">
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5 text-center">
            <SiteEyebrow icon="fa-solid fa-route">How the shared inbox works</SiteEyebrow>
            <h2 className="!m-0 font-heading text-[32px] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-heading sm:text-[40px] lg:text-[46px]">
              From incoming message to meaningful customer interaction.
            </h2>
            <p className="!m-0 text-base leading-relaxed text-body sm:text-lg">
              A conversation should never depend on someone remembering to check a phone. Give your team a clear process for managing every enquiry.
            </p>
          </div>
          <JourneySteps
            framed
            steps={[
              { icon: "fa-light fa-message-lines", title: "A customer reaches out", text: "A customer sends a message to your connected WhatsApp Business number and it lands in your shared inbox.", image: "/assets/img/dashboard/inbox-step-1.webp", alt: "Shared inbox list with new customer chats", width: 1650, height: 990 },
              { icon: "fa-light fa-eye", title: "Your team gets visibility", text: "The incoming conversation is accessible to authorised team members in one central workspace.", image: "/assets/img/dashboard/inbox-step-2.webp", alt: "Open WhatsApp conversation in the shared inbox", width: 1650, height: 990 },
              { icon: "fa-light fa-user-check", title: "The right person takes ownership", text: "Assign the enquiry to the relevant agent or team member based on the nature of the request.", image: "/assets/img/dashboard/inbox-step-3.webp", alt: "Assign conversation menu listing available agents", width: 1650, height: 990 },
              { icon: "fa-light fa-address-card", title: "The conversation moves forward", text: "Your team responds with the relevant customer context and continues the interaction.", image: "/assets/img/dashboard/inbox-step-4.webp", alt: "Contacts with lead stage, owner and follow-up dates", width: 1650, height: 990 },
              { icon: "fa-light fa-chart-mixed", title: "Your business stays in control", text: "Keep conversations organised and measurable, so follow-ups stay on track.", image: "/assets/img/dashboard/inbox-step-5.webp", alt: "Team inbox analytics with ticket status charts", width: 1650, height: 990 },
            ]}
          />
        </Container>
      </section>
      <section id="industries" className="api-section api-soft">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              {" "}
              <h2>Built for Businesses Where Every Customer Conversation Matters.</h2>{" "}
              <p>
                Whether you are converting enquiries, assisting existing customers or managing ongoing relationships,
                your team needs a reliable way to handle communication.
              </p>{" "}
            </header>
            <div className="api-card-grid">
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("ind-ecommerce")} alt="Online clothing-brand owner packing a customer order" chip="Order update sent to Priya" chipIcon="fa-solid fa-box" />
                <h3>E-commerce &amp; Retail</h3>{" "}
                <p>
                  Manage product enquiries, purchase questions, order-related conversations and post-purchase
                  assistance. Help sales and support teams coordinate around the customer journey.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("ind-education")} alt="Admissions counsellor talking with a student and her father" chip="Demo class booked" chipIcon="fa-solid fa-graduation-cap" />
                <h3>Education &amp; EdTech</h3>{" "}
                <p>
                  Organise admission enquiries, course-related questions, counselling conversations and student support.
                  Help your team manage prospective students without losing track of follow-ups.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("ind-healthcare")} alt="Clinic receptionist confirming a patient appointment on the phone" chip="Appointment confirmed · 11:30 AM" chipIcon="fa-solid fa-calendar-check" />
                <h3>Healthcare &amp; Wellness</h3>{" "}
                <p>
                  Coordinate appointment enquiries, service-related questions and patient communication through a more
                  structured team workflow. Handle sensitive customer information in accordance with applicable privacy
                  and compliance requirements.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("ind-travel")} alt="Hotel front-desk staff welcoming a family with luggage" chip="Booking confirmed · 2 nights" chipIcon="fa-solid fa-bed" />
                <h3>Travel &amp; Hospitality</h3>{" "}
                <p>
                  Manage booking enquiries, reservation questions, itinerary assistance and guest communication. Keep
                  conversations accessible to the people responsible for customer service.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("ind-realestate")} alt="Real-estate agent showing a new apartment to a young couple" chip="Site visit scheduled · Sat 4 PM" chipIcon="fa-solid fa-house" />
                <h3>Real Estate</h3>{" "}
                <p>
                  Organise property enquiries, site-visit requests, lead conversations and sales follow-ups. Give your
                  sales team a common place to manage prospective buyers.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <PhotoVisual className="mb-4" src={PRODUCT_IMG("ind-agency")} alt="Small agency team collaborating at a shared desk" chip="New lead assigned to Aman" chipIcon="fa-solid fa-user-check" />
                <h3>Agencies &amp; Service Businesses</h3>{" "}
                <p>
                  Coordinate incoming leads, client requests and ongoing service conversations across account managers,
                  sales representatives and support teams.
                </p>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <section id="ecosystem" className="api-section ">
        <div className="container mxw-1330">
          <div className="fs-api-wrapper plr-20 api-inner">
            <header className="api-intro">
              <h2>Your Shared Inbox Is Where Conversations Happen. AI GreenTick Helps You Manage What Happens Next.</h2>
              <p>
                Customer communication doesn&apos;t begin and end with a reply. It moves through marketing, enquiries,
                automation, sales and ongoing support.
              </p>{" "}
              <p>AI GreenTick brings these capabilities together in one WhatsApp communication platform.</p>
            </header>
            <div className="api-card-grid">
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-plug" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/product/whatsapp-api">WhatsApp Business API</Link>
                </h3>
                <p>
                  Connect your business to the WhatsApp Business Platform and establish the foundation for scalable
                  customer communication.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/product/campaigns">Campaigns &amp; Broadcasts</Link>
                </h3>
                <p>
                  Start customer conversations at scale with WhatsApp marketing campaigns, promotional messages and
                  business updates.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-diagram-project" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/product/chatbot">Chatbot &amp; Flow Builder</Link>
                </h3>
                <p>
                  Automate routine interactions, guide customers through predefined journeys and support your team with
                  automated communication.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-address-book" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/#feature">Contacts &amp; CRM</Link>
                </h3>
                <p>
                  Organise customer information, manage contact records and build a more structured view of your
                  audience.
                </p>
              </LegacyCard>
              <LegacyCard className="api-card">
                <span className="api-icon">
                  <i className="fa-solid fa-store" aria-hidden="true"></i>
                </span>
                <h3>
                  <Link href="/#feature">Catalogue &amp; Commerce</Link>
                </h3>
                <p>Connect product discovery and customer conversations to your commerce journey.</p>
              </LegacyCard>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <CtaSection
        title="Your Customers Are Already Messaging You. Give Your Team a Better Way to Respond."
        paragraphs={[
          "Bring your customer conversations together, give your team clear ownership and manage WhatsApp communication from one organised workspace.",
          "Start building a more coordinated customer communication process with AI GreenTick.",
        ]}
        secondary={{ label: "Book a Personalised Demo", href: "/book-a-demo" }}
      />
      <LegacyFaq className="faq api-section" titleClassName="title" items={FAQS} />{" "}
    </div>
  );
}
