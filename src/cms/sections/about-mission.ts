import type { SectionDef } from "@/lib/cms/schema";

/** Mission heading, picture and the story paragraphs under it. (The title is a copy of the Home security title; edit it here.) */
export const ABOUT_MISSION_DEFAULTS = {
  eyebrow: "Our Mission",
  title: "Enterprise Security & Scale",
  image: "/assets/img/about/mission-img.png",
  alt: "Mountain summit",
  story: [
    { text: "Modern work has become unnecessarily complicated. Teams rely on too many disconnected tools: tasks in one platform, communication in another, files scattered across different spaces. Important information gets buried, workflows slow down, and productivity suffers. We believed work shouldn’t feel this fragmented." },
    { text: "That belief led to the creation of AI GreenTick, a unified platform designed to bring projects, collaboration, automation, and insights together in one place. Instead of switching between multiple tools, teams can focus on what truly matters." },
    { text: "As automation and human creativity converge, the best platforms don’t just manage work, they simplify it and help teams move faster." },
    { text: "Our vision is a future where work feels seamless, collaboration feels natural, and productivity happens effortlessly." },
  ],
};
export type AboutMission = typeof ABOUT_MISSION_DEFAULTS;

export const aboutMission: SectionDef<AboutMission> = {
  key: "about.mission",
  label: "Mission and story",
  page: "About",
  defaults: ABOUT_MISSION_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 80 },
    { name: "title", type: "text", label: "Title", min: 1, max: 160 },
    { name: "image", type: "image", label: "Picture" },
    { name: "alt", type: "text", label: "Picture description (alt text)", min: 0, max: 200 },
    {
      name: "story",
      type: "list",
      label: "Story paragraphs",
      max: 10,
      fields: [{ name: "text", type: "textarea", label: "Paragraph", min: 1, max: 1200 }],
    },
  ],
};
