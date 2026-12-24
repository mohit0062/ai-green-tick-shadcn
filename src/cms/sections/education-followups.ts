import type { SectionDef } from "@/lib/cms/schema";
import { cardList, paragraphs, text, type Card, type Para } from "./industry-fields";

/** "The right follow-up can make the difference": text on the left, five follow-up types on the right. */
export type EducationFollowups = { title: string; paragraphs: Para[]; emphasis: string; items: Card[] };

export const EDUCATION_FOLLOWUPS_DEFAULTS: EducationFollowups = {
  title: "The Right Follow-Up Can Make the Difference",
  paragraphs: [
    { text: "Not every student enrols after the first enquiry. Some need more information. Others need time to decide." },
    { text: "Stay connected without relying on your team to remember every follow-up." },
  ],
  emphasis: "Build a more consistent communication process from the first enquiry to enrolment.",
  items: [
    { title: "Course Enquiry Follow-Ups", text: "Keep interested students informed after their initial enquiry." },
    { title: "Demo Class & Webinar Registrations", text: "Collect registration details through structured WhatsApp conversations and forms." },
    { title: "New Batch Announcements", text: "Inform your audience when registrations open for upcoming batches." },
    { title: "Fee & Schedule Reminders", text: "Communicate relevant reminders and updates to students at the appropriate time." },
    { title: "Re-engagement Campaigns", text: "Reconnect with opted-in contacts to share new programs, upcoming courses, or relevant learning opportunities." },
  ],
};

export const educationFollowups: SectionDef<EducationFollowups> = {
  key: "education.followups",
  label: "The right follow-up",
  page: "Education",
  defaults: EDUCATION_FOLLOWUPS_DEFAULTS,
  fields: [
    text("title", "Section title", 200),
    paragraphs("paragraphs", "Paragraphs", 3),
    text("emphasis", "Highlighted line", 300),
    cardList("items", "Follow-up types", 10),
  ],
};
