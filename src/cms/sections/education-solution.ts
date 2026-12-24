import type { SectionDef } from "@/lib/cms/schema";
import { cardsFields, type CardsData } from "./industry-fields";

/** "Every student enquiry deserves a response": intro text and four cards. */
export const EDUCATION_SOLUTION_DEFAULTS: CardsData = {
  pill: "",
  title: "Every Student Enquiry Deserves a Response",
  intro: [
    { text: "Course enquiries, admission questions, and batch details — every conversation matters." },
    { text: "AI GreenTick keeps enquiries organised and automates follow-ups, helping your team guide more students towards enrolment." },
  ],
  cards: [
    { title: "Missed enquiries?", text: "Keep conversations organised so your team can respond more efficiently." },
    { title: "Delayed follow-ups?", text: "Automate repetitive communication and follow-up workflows." },
    { title: "Too many repetitive questions?", text: "Use automated responses to handle common queries." },
    { title: "New admissions or upcoming batches?", text: "Reach your audience with relevant updates and campaigns." },
  ],
  summary: "",
};

export const educationSolution: SectionDef<CardsData> = {
  key: "education.solution",
  label: "Every enquiry deserves a response",
  page: "Education",
  defaults: EDUCATION_SOLUTION_DEFAULTS,
  fields: cardsFields("Cards", { pill: true }),
};
