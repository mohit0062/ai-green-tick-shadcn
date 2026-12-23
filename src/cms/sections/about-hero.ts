import type { SectionDef } from "@/lib/cms/schema";

/** The title is "<before> [small round video] <after>". The video sits between the two parts. */
export const ABOUT_HERO_DEFAULTS = {
  eyebrow: "About AI GreenTick",
  titleBefore: "AI Automation for Faster",
  titleAfter: "Business Operations",
  video: "/assets/img/hero/hero-title-video.mp4",
  poster: "/assets/img/hero/title-video-img.png",
  description: "The intelligent infrastructure for modern, high-performance organizations.",
};
export type AboutHero = typeof ABOUT_HERO_DEFAULTS;

export const aboutHero: SectionDef<AboutHero> = {
  key: "about.hero",
  label: "Hero",
  page: "About",
  defaults: ABOUT_HERO_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 80 },
    { name: "titleBefore", type: "text", label: "Title, text before the video", min: 1, max: 120 },
    { name: "titleAfter", type: "text", label: "Title, text after the video", min: 1, max: 120 },
    { name: "video", type: "link", label: "Small title video (mp4 path)" },
    { name: "poster", type: "image", label: "Video poster picture" },
    { name: "description", type: "textarea", label: "Description", min: 1, max: 300 },
  ],
};
