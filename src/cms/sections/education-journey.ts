import type { SectionDef } from "@/lib/cms/schema";
import { altText, longText, picture, text } from "./industry-fields";

/** "Make every student conversation count": five numbered steps, each with a picture. */
export const EDUCATION_JOURNEY_DEFAULTS = {
  title: "Make Every Student Conversation Count",
  steps: [
    {
      number: "01",
      title: "Capture More Course Enquiries",
      text: "Bring interested students into a WhatsApp conversation through Click-to-WhatsApp ads on Facebook and Instagram. Make it easier for prospective learners to enquire about your courses and connect with your team.",
      image: "/assets/img/feature/greentick-course-enquiries-faces-fixed.avif",
      alt: "Course enquiries through WhatsApp",
    },
    {
      number: "02",
      title: "Respond Without the Wait",
      text: "Use automated replies and AI-powered conversations to answer common questions about your courses, schedules, and programs, with human support when needed.",
      image: "/assets/img/feature/greentick-respond-rounded.avif",
      alt: "Automated replies to student questions on WhatsApp",
    },
    {
      number: "03",
      title: "Follow Up on Interested Students",
      text: "Set up automated communication workflows to follow up with prospective learners and keep your courses on their radar.",
      image: "/assets/img/feature/greentick-respond-realistic-background.avif",
      alt: "Follow-up communication with prospective students",
    },
    {
      number: "04",
      title: "Make Course Registration Easier",
      text: "Use WhatsApp Flows to collect relevant information through structured forms inside WhatsApp, such as course interests or preferred demo-class dates.",
      image: "/assets/img/feature/greentick-course-registration.avif",
      alt: "Course registration through a WhatsApp form",
    },
    {
      number: "05",
      title: "Keep Your Audience Engaged",
      text: "Share course launches, new batch announcements, webinar invitations, and relevant promotions with opted-in contacts.",
      image: "/assets/img/feature/greentick-audience-engagement-v2.avif",
      alt: "WhatsApp campaign sharing course updates with opted-in learners",
    },
  ],
};
export type EducationJourney = typeof EDUCATION_JOURNEY_DEFAULTS;

export const educationJourney: SectionDef<EducationJourney> = {
  key: "education.journey",
  label: "Every student conversation (steps)",
  page: "Education",
  defaults: EDUCATION_JOURNEY_DEFAULTS,
  fields: [
    text("title", "Section title", 200),
    {
      name: "steps",
      type: "list",
      label: "Steps",
      max: 10,
      fields: [
        text("number", "Step number", 8),
        text("title", "Heading", 160),
        longText("text", "Text"),
        picture("image", "Picture"),
        altText(),
      ],
    },
  ],
};
