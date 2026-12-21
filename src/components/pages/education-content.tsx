// Generated from sastik-frontend/education.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";

export function EducationContent() {
  return (
    <div id="education-page" className="solution-page">
      <section id="education" className="ed-section ed-hero">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-hero-grid">
              <div className="ed-hero-copy">
                <h1>
                  <span className="ed-title-line">Turn Student Enquiries</span>{" "}
                  <span className="ed-title-line">
                    into <span>Enrolments</span>
                  </span>
                </h1>
                <p className="ed-lead">
                  Connect with prospective students, follow up on enquiries, and simplify admissions communication with
                  WhatsApp automation.
                </p>
                <p className="">
                  From promoting courses to answering questions and sending important updates, AI GreenTick helps
                  educational businesses manage conversations and move more students towards enrolment.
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
                <p className="ed-note">Easy to use. Simple to manage. Expert help when you need it.</p>
              </div>
              <figure className="ed-hero-art">
                <img
                  src="/assets/img/hero/education-student-banner-transparent.png"
                  alt="Student booking a demo class through AI GreenTick admissions on WhatsApp"
                  width="1448"
                  height="1086"
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="solution" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Every Student Enquiry Deserves a Response</h2>
            </div>
            <div className="ed-intro-copy">
              {" "}
              <p>Course enquiries, admission questions, and batch details — every conversation matters.</p>{" "}
              <p>
                AI GreenTick keeps enquiries organised and automates follow-ups, helping your team guide more students
                towards enrolment.
              </p>{" "}
            </div>
            <div className="ed-problem-grid">
              <LegacyCard className="ed-problem-card">
                <h3>Missed enquiries?</h3>
                <p className="">Keep conversations organised so your team can respond more efficiently.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--chat" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Delayed follow-ups?</h3>
                <p className="">Automate repetitive communication and follow-up workflows.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--clock" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Too many repetitive questions?</h3>
                <p className="">Use automated responses to handle common queries.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--robot" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>New admissions or upcoming batches?</h3>
                <p className="">Reach your audience with relevant updates and campaigns.</p>
                <span className="ed-enquiry-icon ed-enquiry-icon--announcement" aria-hidden="true"></span>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="feature" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <span className="ed-pill">EVERYTHING YOUR EDUCATION BUSINESS NEEDS</span>
              <h2>One Platform for Student Communication</h2>
            </div>
            <div className="ed-feature-grid">
              <LegacyCard className="ed-feature-card">
                <h3>WhatsApp Campaigns &amp; Broadcasts</h3>
                <p className="">
                  Promote new courses, announce upcoming batches, share webinar invitations, and communicate important
                  updates with your audience.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/edu-campaigns-retina.gif"
                    width="1856"
                    height="1044"
                    loading="lazy"
                    alt="WhatsApp Campaigns & Broadcasts dashboard preview"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>AI Chatbot &amp; Automated Replies</h3>
                <p className="">
                  Handle common questions about your courses and business with automated conversations, helping students
                  get information without waiting for a team member.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/edu-chatbot-retina.webp"
                    width="1120"
                    height="731"
                    loading="lazy"
                    alt="AI Chatbot & Automated Replies dashboard preview"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Automated Workflows</h3>
                <p className="">
                  Create workflows for routine replies, follow-ups, and other repetitive communication tasks, reducing
                  the need for manual intervention.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/edu-workflows-retina.gif"
                    width="1000"
                    height="993"
                    loading="lazy"
                    alt="Automated Workflows dashboard preview"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Shared Team Inbox</h3>
                <p className="">
                  Bring student enquiries into one place. Help your admissions counsellors and support team manage
                  conversations and coordinate responses.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/edu-inbox-retina.webp"
                    width="1000"
                    height="1118"
                    loading="lazy"
                    alt="Shared Team Inbox dashboard preview"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>WhatsApp Flows</h3>
                <p className="">
                  Collect information through interactive forms within WhatsApp. Make it easier for prospective students
                  to share their details and express interest in a course.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/edu-flows-retina.webp"
                    width="1100"
                    height="1215"
                    loading="lazy"
                    alt="WhatsApp Flows dashboard preview"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Contact Management</h3>
                <p className="">
                  Organise your contacts, use labels, and prepare relevant audiences for communication and targeted
                  broadcasts.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/edu-contacts-cursor.gif"
                    width="2050"
                    height="909"
                    loading="lazy"
                    alt="Contacts dashboard opening the filter panel and zooming in on filter options"
                  />
                </div>
              </LegacyCard>
            </div>
            <p className="ed-section-note">Less time spent managing messages. More time spent helping students.</p>
          </div>
        </div>
      </section>
      <section id="journey" className="ed-section">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Make Every Student Conversation Count</h2>
            </div>
            <div className="ed-usecase-rows">
              <article className="ed-usecase-row">
                <div className="ed-usecase-copy">
                  <span className="ed-step-number">01</span>
                  <h3>Capture More Course Enquiries</h3>
                  <p className="">
                    Bring interested students into a WhatsApp conversation through Click-to-WhatsApp ads on Facebook and
                    Instagram. Make it easier for prospective learners to enquire about your courses and connect with
                    your team.
                  </p>
                </div>
                <figure style={{ margin: "0", minWidth: "0" }}>
                  <img
                    src="/assets/img/feature/greentick-course-enquiries-faces-fixed.avif"
                    alt="Course enquiries through WhatsApp"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px" }}
                  />
                </figure>
              </article>
              <article className="ed-usecase-row ed-usecase-reverse">
                <div className="ed-usecase-copy">
                  <span className="ed-step-number">02</span>
                  <h3>Respond Without the Wait</h3>
                  <p className="">
                    Use automated replies and AI-powered conversations to answer common questions about your courses,
                    schedules, and programs, with human support when needed.
                  </p>
                </div>
                <figure style={{ margin: "0", minWidth: "0" }}>
                  <img
                    src="/assets/img/feature/greentick-respond-rounded.avif"
                    alt="Automated replies to student questions on WhatsApp"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px" }}
                  />
                </figure>
              </article>
              <article className="ed-usecase-row">
                <div className="ed-usecase-copy">
                  <span className="ed-step-number">03</span>
                  <h3>Follow Up on Interested Students</h3>
                  <p className="">
                    Set up automated communication workflows to follow up with prospective learners and keep your
                    courses on their radar.
                  </p>
                </div>
                <figure style={{ margin: "0", minWidth: "0" }}>
                  <img
                    src="/assets/img/feature/greentick-respond-realistic-background.avif"
                    alt="Follow-up communication with prospective students"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px" }}
                  />
                </figure>
              </article>
              <article className="ed-usecase-row ed-usecase-reverse">
                <div className="ed-usecase-copy">
                  <span className="ed-step-number">04</span>
                  <h3>Make Course Registration Easier</h3>
                  <p className="">
                    Use WhatsApp Flows to collect relevant information through structured forms inside WhatsApp, such as
                    course interests or preferred demo-class dates.
                  </p>
                </div>
                <figure style={{ margin: "0", minWidth: "0" }}>
                  <img
                    src="/assets/img/feature/greentick-course-registration.avif"
                    alt="Course registration through a WhatsApp form"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px" }}
                  />
                </figure>
              </article>
              <article className="ed-usecase-row">
                <div className="ed-usecase-copy">
                  <span className="ed-step-number">05</span>
                  <h3>Keep Your Audience Engaged</h3>
                  <p className="">
                    Share course launches, new batch announcements, webinar invitations, and relevant promotions with
                    opted-in contacts.
                  </p>
                </div>
                <figure style={{ margin: "0", minWidth: "0" }}>
                  <img
                    src="/assets/img/feature/greentick-audience-engagement-v2.avif"
                    alt="WhatsApp campaign sharing course updates with opted-in learners"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px" }}
                  />
                </figure>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section id="audience" className="ed-section">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>From Local Coaching Centres to Growing EdTech Brands</h2>
            </div>
            <div className="ed-audience-grid">
              <LegacyCard className="ed-audience-card">
                <img
                  src="/assets/img/audience/presentation1_tqkp.svg"
                  alt=""
                  width="120"
                  height="80"
                  loading="lazy"
                  style={{
                    display: "block",
                    flex: "none",
                    maxWidth: "100%",
                    objectFit: "contain",
                    marginBottom: "12px",
                  }}
                />
                <div>
                  <h3>Coaching Institutes</h3>
                  <p className="">
                    Promote new batches, answer course enquiries, share class schedules, and follow up with students who
                    are considering joining.
                  </p>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-audience-card">
                <img
                  src="/assets/img/audience/back_to_school_inwc.svg"
                  alt=""
                  width="120"
                  height="80"
                  loading="lazy"
                  style={{
                    display: "block",
                    flex: "none",
                    maxWidth: "100%",
                    objectFit: "contain",
                    marginBottom: "12px",
                  }}
                />
                <div>
                  <h3>Schools &amp; Colleges</h3>
                  <p className="">
                    Communicate admission information, application updates, event announcements, and other relevant
                    information with students and parents.
                  </p>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-audience-card">
                <img
                  src="/assets/img/audience/studying_s3l7.svg"
                  alt=""
                  width="120"
                  height="80"
                  loading="lazy"
                  style={{
                    display: "block",
                    flex: "none",
                    maxWidth: "100%",
                    objectFit: "contain",
                    marginBottom: "12px",
                  }}
                />
                <div>
                  <h3>Online Learning Platforms</h3>
                  <p className="">
                    Engage prospective learners, promote online programs, share webinar invitations, and automate
                    routine communication.
                  </p>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-audience-card">
                <img
                  src="/assets/img/audience/coding_6mjf.svg"
                  alt=""
                  width="120"
                  height="80"
                  loading="lazy"
                  style={{
                    display: "block",
                    flex: "none",
                    maxWidth: "100%",
                    objectFit: "contain",
                    marginBottom: "12px",
                  }}
                />
                <div>
                  <h3>Training &amp; Skill Development Institutes</h3>
                  <p className="">
                    Generate interest in upcoming training programs, share course details, and stay connected with
                    prospective learners throughout the admission process.
                  </p>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-audience-card">
                <img
                  src="/assets/img/audience/videographer_nnc7.svg"
                  alt=""
                  width="120"
                  height="80"
                  loading="lazy"
                  style={{
                    display: "block",
                    flex: "none",
                    maxWidth: "100%",
                    objectFit: "contain",
                    marginBottom: "12px",
                  }}
                />
                <div>
                  <h3>Online Course Creators</h3>
                  <p className="">
                    Promote new courses, answer questions from interested learners, and reconnect with your audience
                    when new learning opportunities become available.
                  </p>
                </div>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="follow-ups" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-followup-grid">
              <div className="ed-followup-copy">
                <div className="ed-section-heading">
                  <h2>The Right Follow-Up Can Make the Difference</h2>
                </div>
                <p className="">
                  Not every student enrols after the first enquiry. Some need more information. Others need time to
                  decide.
                </p>
                <p className="">Stay connected without relying on your team to remember every follow-up.</p>
                <p className="ed-emphasis">
                  Build a more consistent communication process from the first enquiry to enrolment.
                </p>
              </div>
              <div className="ed-followup-list">
                <article className="ed-followup-item">
                  <span className="ed-icon">
                    <i className="fa-solid fa-comment-dots" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3>Course Enquiry Follow-Ups</h3>
                    <p className="">Keep interested students informed after their initial enquiry.</p>
                  </div>
                </article>
                <article className="ed-followup-item">
                  <span className="ed-icon">
                    <i className="fa-solid fa-calendar-check" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3>Demo Class &amp; Webinar Registrations</h3>
                    <p className="">
                      Collect registration details through structured WhatsApp conversations and forms.
                    </p>
                  </div>
                </article>
                <article className="ed-followup-item">
                  <span className="ed-icon">
                    <i className="fa-solid fa-bullhorn" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3>New Batch Announcements</h3>
                    <p className="">Inform your audience when registrations open for upcoming batches.</p>
                  </div>
                </article>
                <article className="ed-followup-item">
                  <span className="ed-icon">
                    <i className="fa-solid fa-bell" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3>Fee &amp; Schedule Reminders</h3>
                    <p className="">Communicate relevant reminders and updates to students at the appropriate time.</p>
                  </div>
                </article>
                <article className="ed-followup-item">
                  <span className="ed-icon">
                    <i className="fa-solid fa-arrows-rotate" aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3>Re-engagement Campaigns</h3>
                    <p className="">
                      Reconnect with opted-in contacts to share new programs, upcoming courses, or relevant learning
                      opportunities.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="team-inbox" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>All Your Student Conversations. One Shared Inbox.</h2>
            </div>
            <div className="ed-inbox-grid">
              <div>
                <p className="">
                  When multiple counsellors handle enquiries across separate chats and devices, keeping track of
                  conversations becomes difficult.
                </p>
                <p className="">
                  AI GreenTick helps bring customer conversations together so your team can manage enquiries more
                  systematically.
                </p>
                <ul className="ed-check-list">
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Keep conversations organised in a
                    shared inbox.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Help team members respond to incoming
                    enquiries.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Use automated responses for common
                    questions.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Create workflows for repetitive
                    communication.
                  </li>
                  <li>
                    <i className="fa-solid fa-circle-check" aria-hidden="true"></i>Make it easier to manage growing
                    enquiry volumes.
                  </li>
                </ul>
                <p className="">
                  Give your admissions team a simpler way to stay on top of conversations and help prospective students
                  take the next step.
                </p>
              </div>
              <figure className="ed-inbox-preview" style={{ minWidth: "0", margin: "0" }}>
                <img
                  src="/assets/img/feature/education-shared-inbox-tour.gif"
                  width="1360"
                  height="894"
                  loading="lazy"
                  alt="Shared inbox demo showing the Teams tab, a selected conversation and its team replies"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="support" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Technology Should Make Your Work Easier, Not Harder.</h2>
            </div>
            <div className="ed-support-intro">
              <p className="">You don&apos;t need another complicated tool to manage.</p>
              <p className="">
                AI GreenTick is designed to make WhatsApp communication easier for businesses, including teams without
                technical expertise.
              </p>
            </div>
            <div className="ed-support-grid">
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-compass" aria-hidden="true"></i>
                </span>
                <h3>Guided Onboarding</h3>
                <p className="">
                  Get help understanding the platform and identifying the features relevant to your institution.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-sliders" aria-hidden="true"></i>
                </span>
                <h3>Setup Assistance</h3>
                <p className="">
                  Receive assistance with configuring your account and getting started with your communication
                  workflows.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
                <h3>Dedicated Support</h3>
                <p className="">
                  Have a team available to explain the platform and guide you through its capabilities.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-table-columns" aria-hidden="true"></i>
                </span>
                <h3>Simple to Manage</h3>
                <p className="">
                  Use an intuitive dashboard to manage broadcasts, conversations, contacts, and automations.
                </p>
              </LegacyCard>
            </div>
            <p className="ed-section-note">
              We&apos;ll help you get started, so you can focus on your students and your business.
            </p>
          </div>
        </div>
      </section>
      <CtaSection
        title={"Ready to Make Student Communication Simpler?"}
        paragraphs={["Spend less time managing repetitive messages and more time growing your education business.", "With AI GreenTick, you can engage prospective students, organise enquiries, automate communication, and build better connections throughout the student journey."]}
        primary={{ label: "Get Started with AI GreenTick", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />
    </div>
  );
}
