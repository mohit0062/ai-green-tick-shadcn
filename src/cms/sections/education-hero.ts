import type { SectionDef } from "@/lib/cms/schema";
import { altText, link, longText, picture, text } from "./industry-fields";

/** Top block of /education. The title is shown on two lines; the last word is highlighted. */
export const EDUCATION_HERO_DEFAULTS = {
  titleLine1: "Turn Student Enquiries",
  titleLine2Start: "into",
  titleHighlight: "Enrolments",
  lead: "Connect with prospective students, follow up on enquiries, and simplify admissions communication with WhatsApp automation.",
  body: "From promoting courses to answering questions and sending important updates, AI GreenTick helps educational businesses manage conversations and move more students towards enrolment.",
  primaryLabel: "Get Started",
  primaryHref: "/contact",
  secondaryLabel: "Talk to Our Team",
  secondaryHref: "/contact",
  note: "Easy to use. Simple to manage. Expert help when you need it.",
  image: "/assets/img/hero/education-student-banner-transparent.png",
  alt: "Student booking a demo class through AI GreenTick admissions on WhatsApp",
};
export type EducationHero = typeof EDUCATION_HERO_DEFAULTS;

export const educationHero: SectionDef<EducationHero> = {
  key: "education.hero",
  label: "Top banner",
  page: "Education",
  defaults: EDUCATION_HERO_DEFAULTS,
  fields: [
    text("titleLine1", "Title, first line", 120),
    text("titleLine2Start", "Title, second line (plain words)", 60),
    text("titleHighlight", "Title, highlighted word", 60),
    text("lead", "Intro line (large)", 400),
    longText("body", "Intro paragraph"),
    text("primaryLabel", "Main button text", 80),
    link("primaryHref", "Main button link"),
    text("secondaryLabel", "Second button text", 80),
    link("secondaryHref", "Second button link"),
    text("note", "Small line under the buttons", 300),
    picture("image", "Hero picture"),
    altText(),
  ],
};
