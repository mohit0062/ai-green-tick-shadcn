// Generated from sastik-frontend/agencies.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";

export function AgenciesContent() {
  return (
    <div id="education-page" className="solution-page healthcare-page agencies-page">
      <section id="agencies" className="ed-section ed-hero">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-hero-grid">
              <div className="ed-hero-copy">
                <span className="ed-pill">WhatsApp Automation for Marketing Agencies &amp; IT Companies</span>
                <h1>Turn Conversations into Business Opportunities.</h1>
                <p className="ed-lead">
                  Generate leads, automate customer communication, and build stronger client relationships with AI
                  GreenTick.
                </p>
                <p className="">
                  Whether you&apos;re managing campaigns for multiple brands or delivering technology solutions to
                  growing businesses, AI GreenTick helps you streamline conversations, automate repetitive tasks, and
                  engage customers through WhatsApp.
                </p>
                <div className="ed-actions">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Get Started <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Button>
                  <Button
                    variant="fintechOutline"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Talk to Our Team
                  </Button>
                </div>
                <p className="ed-note">Smarter communication. Streamlined workflows. More opportunities to grow.</p>
              </div>
              <figure className="hc-hero-art">
                <img
                  src="/assets/img/hero/agency-whatsapp.webp"
                  width="1440"
                  height="1080"
                  alt="Agency teammates reviewing a lead on a phone"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hc-hero-message">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                  <div>
                    <strong>New demo enquiry</strong>
                    <small>Assigned to the sales team</small>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="solution" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Less Time Managing Conversations. More Time Growing Your Business.</h2>
            </div>
            <div className="ed-intro-copy">
              <p className="">
                Marketing agencies need to engage leads, nurture prospects, and deliver meaningful results for clients.
                IT companies need to manage enquiries, support customers, and communicate important updates efficiently.
              </p>
              <p className="">
                But when conversations are scattered across inboxes and follow-ups rely on manual effort, opportunities
                can get missed.
              </p>
              <p className="">
                AI GreenTick helps bring customer communication and automation together in one accessible platform.
              </p>
            </div>
            <div className="ed-problem-grid">
              <LegacyCard className="ed-problem-card">
                <h3>Missed follow-ups?</h3>
                <p className="">Automate routine communication to keep conversations moving.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--clock" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Repetitive customer queries?</h3>
                <p className="">Use chatbots and automated responses to handle common questions.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--chat" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Growing communication volumes?</h3>
                <p className="">Manage enquiries through a shared team inbox.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--inbox" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Campaigns that need better engagement?</h3>
                <p className="">Reach opted-in audiences with relevant WhatsApp broadcasts.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--megaphone" aria-hidden="true"></span>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="audience" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Deliver More Value Through Every Client Conversation.</h2>
            </div>
            <p className="hc-intro">
              Extend your marketing services beyond clicks and impressions. Help businesses engage prospective
              customers, nurture leads, and maintain meaningful conversations throughout the customer journey.
            </p>
            <div className="hc-card-grid">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-magnet" aria-hidden="true"></i>
                </span>
                <h3>Generate Leads Through WhatsApp</h3>
                <p className="">
                  Use Click-to-WhatsApp campaigns to bring interested prospects directly into conversations with your
                  clients&apos; businesses.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-clock" aria-hidden="true"></i>
                </span>
                <h3>Automate Lead Follow-Ups</h3>
                <p className="">
                  Create workflows that help businesses respond to enquiries and follow up with prospective customers
                  more consistently.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
                </span>
                <h3>Run Targeted Campaigns</h3>
                <p className="">
                  Use WhatsApp broadcasts to communicate promotions, product launches, events, and other relevant
                  updates to opted-in audiences.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-inbox" aria-hidden="true"></i>
                </span>
                <h3>Simplify Client Communication</h3>
                <p className="">
                  Help businesses manage customer enquiries through a shared inbox, making it easier for teams to
                  coordinate responses.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-robot" aria-hidden="true"></i>
                </span>
                <h3>Reduce Repetitive Work</h3>
                <p className="">
                  Use chatbots and automated workflows to handle common questions and routine interactions.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-handshake" aria-hidden="true"></i>
                </span>
                <h3>Support Long-Term Customer Engagement</h3>
                <p className="">
                  Help clients stay connected with their audiences through timely updates, follow-ups, and re-engagement
                  campaigns.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              Give your clients more ways to turn customer interest into meaningful business outcomes.
            </p>
          </div>
        </div>
      </section>
      <section id="technology" className="ed-section ed-mint">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Make Customer Communication Work Smarter.</h2>
            </div>
            <p className="hc-intro">
              From software enquiries to onboarding updates and customer support, technology businesses manage
              conversations at every stage of the customer relationship.
            </p>
            <p className="hc-intro">
              AI GreenTick helps IT companies simplify routine communication and manage customer interactions more
              efficiently.
            </p>
            <div className="hc-card-grid">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-comments" aria-hidden="true"></i>
                </span>
                <h3>Manage Sales Enquiries</h3>
                <p className="">
                  Respond to prospective customers, share service information, and follow up with businesses exploring
                  your solutions.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-route" aria-hidden="true"></i>
                </span>
                <h3>Automate Customer Onboarding Communication</h3>
                <p className="">
                  Create workflows for routine welcome messages, onboarding instructions, and relevant updates,
                  depending on your business process.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
                <h3>Streamline Customer Support</h3>
                <p className="">
                  Use automated responses for common questions and bring customer conversations into a shared team
                  inbox.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-bell" aria-hidden="true"></i>
                </span>
                <h3>Communicate Product &amp; Service Updates</h3>
                <p className="">
                  Share important announcements, new service information, maintenance notices, and other relevant
                  updates with appropriate audiences.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-calendar-check" aria-hidden="true"></i>
                </span>
                <h3>Simplify Appointment &amp; Demo Follow-Ups</h3>
                <p className="">
                  Keep prospects informed about scheduled demonstrations, consultations, and next steps through timely
                  communication.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-heart" aria-hidden="true"></i>
                </span>
                <h3>Maintain Customer Relationships</h3>
                <p className="">
                  Reconnect with existing customers to share relevant product updates, new capabilities, and service
                  announcements.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              Spend less time coordinating routine messages and more time delivering value to your customers.
            </p>
          </div>
        </div>
      </section>
      <section id="feature" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Everything You Need to Manage Customer Conversations.</h2>
            </div>
            <p className="hc-intro">Bring campaigns, customer engagement, and automation together with AI GreenTick.</p>
            <div className="ed-feature-grid">
              <LegacyCard className="ed-feature-card">
                <h3>WhatsApp Campaigns &amp; Broadcasts</h3>
                <p className="">
                  Communicate product launches, promotional offers, events, and business updates to opted-in audiences.
                </p>
                <div className="ed-dashboard-stage">
                  <picture>
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet="/assets/img/feature/agency-campaigns.webp"
                    />
                    <img
                      src="/assets/img/feature/agency-campaigns.gif"
                      width="1440"
                      height="820"
                      loading="lazy"
                      decoding="async"
                      alt="Dashboard opens the WhatsApp broadcast setup"
                    />
                  </picture>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Chatbots &amp; Automated Responses</h3>
                <p className="">
                  Answer common questions and guide customers through predefined conversation flows without requiring a
                  team member to handle every interaction manually.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/agency-chatbot.webp"
                    width="960"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Chatbot builder and available response actions"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Workflow Automation</h3>
                <p className="">
                  Automate repetitive communication and follow-up processes to help your team work more efficiently.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/agency-workflows.webp"
                    width="960"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Dashboard templates for lead qualification and customer support"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Shared Team Inbox</h3>
                <p className="">
                  Bring customer conversations into one place, helping teams manage incoming enquiries and coordinate
                  responses.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/agency-inbox.webp"
                    width="960"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Client Success inbox with a product demo enquiry"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Contact Management</h3>
                <p className="">
                  Organise contacts and prepare relevant audiences for targeted customer communication.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/agency-contacts.webp"
                    width="960"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Contact management panel with audience filters"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Customer Engagement</h3>
                <p className="">
                  Stay connected with prospects and existing customers through timely messages, follow-ups, and relevant
                  updates.
                </p>
                <div className="ed-dashboard-stage">
                  <picture>
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet="/assets/img/feature/agency-engagement.webp"
                    />
                    <img
                      src="/assets/img/feature/agency-engagement.gif"
                      width="1440"
                      height="820"
                      loading="lazy"
                      decoding="async"
                      alt="Client Success inbox opens a demo enquiry and shows the follow-up conversation"
                    />
                  </picture>
                </div>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="journey" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Keep Every Conversation Moving Forward.</h2>
            </div>
            <p className="hc-intro">
              Customer relationships don&apos;t end when a lead comes in or a campaign goes live. The real opportunity
              lies in how you respond, follow up, and maintain engagement.
            </p>
            <div className="hc-card-grid agency-journey">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-magnet" aria-hidden="true"></i>
                </span>
                <h3>Attract</h3>
                <p className="">
                  Bring prospective customers into conversations through relevant campaigns and Click-to-WhatsApp ads.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-comments" aria-hidden="true"></i>
                </span>
                <h3>Engage</h3>
                <p className="">
                  Answer questions, share information, and help prospects understand your products or services.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-clock" aria-hidden="true"></i>
                </span>
                <h3>Follow Up</h3>
                <p className="">Use automated workflows to maintain timely communication with interested prospects.</p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
                <h3>Support</h3>
                <p className="">Manage customer enquiries and help your team respond more efficiently.</p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-heart" aria-hidden="true"></i>
                </span>
                <h3>Retain</h3>
                <p className="">
                  Stay connected with existing customers through relevant updates and ongoing engagement.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              Create a more consistent customer experience from the first interaction onwards.
            </p>
          </div>
        </div>
      </section>
      <section id="support" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Powerful Automation. Without the Technical Complexity.</h2>
            </div>
            <p className="hc-intro">
              You shouldn&apos;t need a dedicated technical team just to manage everyday customer communication.
            </p>
            <p className="hc-intro">
              AI GreenTick combines an intuitive dashboard with guided onboarding and dedicated support to make getting
              started easier.
            </p>
            <div className="ed-support-grid">
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-map" aria-hidden="true"></i>
                </span>
                <h3>Guided Onboarding</h3>
                <p className="">
                  Understand the platform and identify the capabilities most relevant to your business.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-sliders" aria-hidden="true"></i>
                </span>
                <h3>Setup Assistance</h3>
                <p className="">Get help configuring your account and setting up suitable communication workflows.</p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
                <h3>Dedicated Support</h3>
                <p className="">
                  Work with a team that can explain the platform, answer questions, and guide you through its features.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-table-columns" aria-hidden="true"></i>
                </span>
                <h3>Simple to Manage</h3>
                <p className="">
                  Manage campaigns, conversations, contacts, and automations through an accessible interface without
                  requiring advanced technical expertise.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              We help you get started, so you can focus on growing your business and serving your clients.
            </p>
          </div>
        </div>
      </section>
      <CtaSection
        title={"Ready to Make Every Conversation Count?"}
        paragraphs={["Help your clients engage leads more effectively, or make customer communication simpler across your own technology business.", "With AI GreenTick, bring WhatsApp messaging, customer engagement, and automation together in one easy-to-use platform."]}
        primary={{ label: "Get Started with AI GreenTick", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />{" "}
    </div>
  );
}
