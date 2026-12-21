// Generated from sastik-frontend/healthcare.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";

export function HealthcareContent() {
  return (
    <div id="education-page" className="solution-page healthcare-page">
      <section id="healthcare" className="ed-section ed-hero">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-hero-grid">
              <div className="ed-hero-copy">
                <span className="ed-pill">WhatsApp Business Platform for Healthcare</span>
                <h1>Simplify Patient Communication. Transform Healthcare Experiences.</h1>
                <p className="ed-lead">
                  Deliver timely updates, manage patient enquiries, and automate routine communication with AI
                  GreenTick.
                </p>
                <p className="">
                  From appointment enquiries and consultation reminders to service updates and patient follow-ups, bring
                  your healthcare communication together on one easy-to-use WhatsApp platform.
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
                <p className="ed-note">Smarter communication. Streamlined operations. Better patient engagement.</p>
              </div>
              <figure className="hc-hero-art">
                <img
                  src="/assets/img/hero/healthcare-reception.webp"
                  width="1440"
                  height="1080"
                  fetchPriority="high"
                  alt="Clinic receptionist helping a visitor at a reception desk"
                />
                <div className="hc-hero-message">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                  <div>
                    <strong>Appointment confirmed</strong>
                    <small>Tomorrow at 10:30 AM</small>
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
              <span className="ed-pill">PATIENT COMMUNICATION</span>
              <h2>Every Patient Interaction Matters. Make Each One Count.</h2>
            </div>
            <div className="ed-intro-copy">
              <p className="">
                A seamless healthcare experience begins long before a patient walks through your doors. From finding the
                right specialist to booking an appointment and receiving follow-up information, every interaction shapes
                the patient experience.
              </p>
              <p className="">
                AI GreenTick helps healthcare providers simplify these interactions through WhatsApp automation and
                centralised communication.
              </p>
            </div>
            <div className="ed-problem-grid">
              <LegacyCard className="ed-problem-card">
                <h3>Make Healthcare Services More Accessible</h3>
                <p className="">
                  Help patients discover your services, enquire about consultations, and get answers to common
                  questions.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--hospital" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Simplify Appointment Management</h3>
                <p className="">
                  Streamline appointment-related communication with automated confirmations, reminders, and schedule
                  updates.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--calendar" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Keep Patients Informed</h3>
                <p className="">
                  Share important announcements, service information, and timely updates through WhatsApp.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--bell" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Strengthen Patient Engagement</h3>
                <p className="">
                  Maintain consistent communication with relevant follow-ups, preventive healthcare updates, and future
                  appointment reminders.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--heart" aria-hidden="true"></span>
              </LegacyCard>
            </div>
            <p className="hc-summary">Give patients a more convenient way to connect with your healthcare services.</p>
          </div>
        </div>
      </section>
      <section id="feature" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <span className="ed-pill">KEY CAPABILITIES</span>
              <h2>Everything You Need to Manage Patient Communication</h2>
            </div>
            <p className="hc-intro">
              Bring everyday healthcare communication into one platform. Reduce repetitive administrative work and help
              your team stay connected with patients.
            </p>
            <div className="ed-feature-grid">
              <LegacyCard className="ed-feature-card">
                <h3>Automated Appointment Reminders</h3>
                <p className="">
                  Reduce missed appointments with timely WhatsApp reminders and confirmations. Keep patients informed
                  about upcoming consultations, appointment changes, and scheduling updates.
                </p>
                <div className="ed-dashboard-stage">
                  <picture>
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet="/assets/img/feature/healthcare-feature-reminders.webp"
                    />
                    <img
                      src="/assets/img/feature/healthcare-feature-reminders.gif"
                      width="1440"
                      height="780"
                      loading="lazy"
                      decoding="async"
                      alt="Dashboard opens the appointment reminder campaign and zooms in on its setup"
                    />
                  </picture>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>AI-Powered Patient Enquiries</h3>
                <p className="">
                  Provide quick responses to frequently asked questions about your services, consultation timings,
                  clinic locations, and other essential information through automated conversations.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/healthcare-feature-chatbot.webp"
                    width="960"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Patient enquiry chatbot dashboard for clinic hours and consultation questions"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Streamlined Patient Follow-Ups</h3>
                <p className="">
                  Stay connected with patients after consultations through scheduled follow-up communication,
                  appointment reminders, and relevant service updates.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/healthcare-feature-followups.webp"
                    width="960"
                    height="680"
                    loading="lazy"
                    decoding="async"
                    alt="Appointment Desk conversation about rescheduling and follow-up"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>WhatsApp Campaigns &amp; Broadcasts</h3>
                <p className="">
                  Promote new healthcare services, announce health check-up packages, share awareness initiatives, and
                  communicate relevant updates with opted-in audiences.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/healthcare-feature-campaigns.webp"
                    width="960"
                    height="680"
                    loading="lazy"
                    decoding="async"
                    alt="WhatsApp campaign dashboard with sample clinic broadcasts"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Centralised Patient Conversations</h3>
                <p className="">
                  Manage incoming enquiries through a shared team inbox. Enable your reception, administration, and
                  support teams to handle conversations more efficiently.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/healthcare-feature-inbox.webp"
                    width="960"
                    height="680"
                    loading="lazy"
                    decoding="async"
                    alt="Shared inbox with clinic team queues and the Appointment Desk"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Automated Communication Workflows</h3>
                <p className="">
                  Create automated workflows for repetitive enquiries, reminders, and routine communication. Save
                  administrative time while maintaining consistent patient engagement.
                </p>
                <div className="ed-dashboard-stage">
                  <picture>
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet="/assets/img/feature/healthcare-feature-workflows.webp"
                    />
                    <img
                      src="/assets/img/feature/healthcare-feature-workflows.gif"
                      width="1440"
                      height="780"
                      loading="lazy"
                      decoding="async"
                      alt="Dashboard filters automation templates and shows a patient follow-up template"
                    />
                  </picture>
                </div>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="audience" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <span className="ed-pill">INDUSTRY USE CASES</span>
              <h2>Tailored Communication for Every Healthcare Provider</h2>
            </div>
            <p className="hc-intro">
              Whether you operate an independent clinic, a diagnostic centre, or a multi-location healthcare
              organisation, AI GreenTick helps simplify patient communication.
            </p>
            <div className="hc-card-grid">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-hospital" aria-hidden="true"></i>
                </span>
                <h3>Hospitals &amp; Multi-Speciality Centres</h3>
                <p className="">
                  Manage general enquiries, share department information, communicate appointment updates, and
                  streamline routine patient interactions.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-stethoscope" aria-hidden="true"></i>
                </span>
                <h3>Clinics &amp; Private Practitioners</h3>
                <p className="">
                  Respond to consultation enquiries, share clinic information, send appointment reminders, and maintain
                  consistent communication with patients.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-tooth" aria-hidden="true"></i>
                </span>
                <h3>Dental Clinics</h3>
                <p className="">
                  Simplify consultation enquiries, communicate appointment schedules, and send timely reminders to help
                  patients stay on track with their visits.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-flask-vial" aria-hidden="true"></i>
                </span>
                <h3>Diagnostic Centres &amp; Laboratories</h3>
                <p className="">
                  Communicate test-related instructions, booking information, and report availability notifications
                  through organised messaging workflows.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-heart-pulse" aria-hidden="true"></i>
                </span>
                <h3>Wellness &amp; Preventive Healthcare Centres</h3>
                <p className="">
                  Promote wellness programs, preventive health check-ups, and new services while keeping interested
                  audiences informed.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-video" aria-hidden="true"></i>
                </span>
                <h3>Telehealth &amp; Online Healthcare Providers</h3>
                <p className="">
                  Manage service enquiries, guide patients through administrative processes, and communicate
                  consultation-related updates through WhatsApp.
                </p>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="automation" className="ed-section ed-mint">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <span className="ed-pill">AUTOMATION &amp; EFFICIENCY</span>
              <h2>Automate Routine Communication. Focus More on Patient Care.</h2>
            </div>
            <p className="hc-intro">
              Your team has more important responsibilities than manually answering repetitive enquiries and sending
              individual reminders.
            </p>
            <p className="hc-intro">
              With AI GreenTick, healthcare providers can automate everyday communication and make patient interactions
              more efficient.
            </p>
            <div className="hc-card-grid">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-calendar-check" aria-hidden="true"></i>
                </span>
                <h3>Appointment Confirmations</h3>
                <p className="">
                  Automatically communicate appointment details and confirmations to help patients stay informed.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-bell" aria-hidden="true"></i>
                </span>
                <h3>Consultation Reminders</h3>
                <p className="">
                  Send timely reminders before scheduled consultations to help reduce missed appointments.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
                </span>
                <h3>Service &amp; Clinic Updates</h3>
                <p className="">
                  Keep patients informed about operating hours, new services, schedule changes, and important
                  announcements.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-circle-question" aria-hidden="true"></i>
                </span>
                <h3>Frequently Asked Questions</h3>
                <p className="">
                  Use automated conversations to address common questions about consultations, services, locations, and
                  timings.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-comment-medical" aria-hidden="true"></i>
                </span>
                <h3>Post-Consultation Communication</h3>
                <p className="">
                  Schedule relevant follow-ups and future appointment reminders to maintain continuity in patient
                  engagement.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-heart-pulse" aria-hidden="true"></i>
                </span>
                <h3>Health Awareness Campaigns</h3>
                <p className="">
                  Share preventive healthcare information, screening initiatives, and service announcements with
                  relevant opted-in audiences.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              Create a more efficient communication process without compromising the personal touch.
            </p>
          </div>
        </div>
      </section>
      <section id="team-inbox" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <span className="ed-pill">TEAM COMMUNICATION</span>
              <h2>One Shared Inbox. Better Coordination. Faster Responses.</h2>
            </div>
            <div className="ed-inbox-grid">
              <div>
                <p className="">
                  When patient enquiries are distributed across multiple devices and team members, managing
                  conversations becomes increasingly difficult.
                </p>
                <p className="">
                  AI GreenTick brings your WhatsApp conversations into a centralised shared inbox, helping your team
                  manage enquiries and coordinate responses more effectively.
                </p>
                <ul className="ed-check-list">
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Manage incoming patient enquiries
                    from one shared workspace.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Enable multiple team members to
                    handle conversations.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Use automated responses for
                    frequently asked questions.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Organise repetitive communication
                    through automated workflows.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Improve visibility across ongoing
                    customer conversations.
                  </li>
                </ul>
                <p className="">
                  Give your administrative and support teams the tools to manage communication more systematically.
                </p>
              </div>
              <figure className="hc-inbox-art">
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/img/feature/healthcare-inbox.webp" />
                  <img
                    src="/assets/img/feature/healthcare-inbox.gif"
                    width="1200"
                    height="720"
                    loading="lazy"
                    alt="Demo clinic inbox opens a consultation enquiry and shows the appointment desk assigned to respond"
                  />
                </picture>
                <figcaption>Sample clinic conversations</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="support" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <span className="ed-pill">ONBOARDING &amp; SUPPORT</span>
              <h2>Advanced Communication Technology, Made Simple.</h2>
            </div>
            <p className="hc-intro">
              Adopting a new technology platform shouldn&apos;t mean adding complexity to your daily operations.
            </p>
            <p className="hc-intro">
              AI GreenTick combines an intuitive dashboard with dedicated onboarding and setup assistance, making it
              easier for healthcare businesses to get started.
            </p>
            <div className="ed-support-grid">
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-map" aria-hidden="true"></i>
                </span>
                <h3>Guided Onboarding</h3>
                <p className="">
                  Understand the platform, explore its capabilities, and identify the features that best suit your
                  communication requirements.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-sliders" aria-hidden="true"></i>
                </span>
                <h3>Dedicated Setup Assistance</h3>
                <p className="">
                  Get support with account configuration and setting up relevant communication workflows.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
                <h3>Expert Guidance</h3>
                <p className="">
                  Work with a dedicated team that helps you navigate the platform and make the most of its features.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-table-columns" aria-hidden="true"></i>
                </span>
                <h3>Easy-to-Use Dashboard</h3>
                <p className="">
                  Manage campaigns, conversations, contacts, and automations through a simple interface—without
                  requiring advanced technical expertise.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              We make technology easier to adopt, so your team can focus on what matters most.
            </p>
          </div>
        </div>
      </section>
      <CtaSection
        title={"Better Healthcare Communication Starts Here."}
        paragraphs={["Make patient interactions more convenient, simplify administrative communication, and build stronger connections with the people you serve.", "With AI GreenTick, bring WhatsApp communication and automation together to create more efficient healthcare experiences."]}
        primary={{ label: "Get Started with AI GreenTick", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />{" "}
    </div>
  );
}
