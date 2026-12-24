import type { SectionDef } from "@/lib/cms/schema";
import { longText, picture, text } from "./industry-fields";

/** "From local coaching centres to growing EdTech brands": five business types, each with a small drawing. */
export const EDUCATION_AUDIENCE_DEFAULTS = {
  title: "From Local Coaching Centres to Growing EdTech Brands",
  cards: [
    {
      title: "Coaching Institutes",
      text: "Promote new batches, answer course enquiries, share class schedules, and follow up with students who are considering joining.",
      image: "/assets/img/audience/presentation1_tqkp.svg",
    },
    {
      title: "Schools & Colleges",
      text: "Communicate admission information, application updates, event announcements, and other relevant information with students and parents.",
      image: "/assets/img/audience/back_to_school_inwc.svg",
    },
    {
      title: "Online Learning Platforms",
      text: "Engage prospective learners, promote online programs, share webinar invitations, and automate routine communication.",
      image: "/assets/img/audience/studying_s3l7.svg",
    },
    {
      title: "Training & Skill Development Institutes",
      text: "Generate interest in upcoming training programs, share course details, and stay connected with prospective learners throughout the admission process.",
      image: "/assets/img/audience/coding_6mjf.svg",
    },
    {
      title: "Online Course Creators",
      text: "Promote new courses, answer questions from interested learners, and reconnect with your audience when new learning opportunities become available.",
      image: "/assets/img/audience/videographer_nnc7.svg",
    },
  ],
};
export type EducationAudience = typeof EDUCATION_AUDIENCE_DEFAULTS;

export const educationAudience: SectionDef<EducationAudience> = {
  key: "education.audience",
  label: "Who it is for",
  page: "Education",
  defaults: EDUCATION_AUDIENCE_DEFAULTS,
  fields: [
    text("title", "Section title", 200),
    {
      name: "cards",
      type: "list",
      label: "Business types",
      max: 10,
      fields: [text("title", "Heading", 160), longText("text", "Text"), picture("image", "Small drawing")],
    },
  ],
};
