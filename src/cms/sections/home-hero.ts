import type { SectionDef } from "@/lib/cms/schema";

/** Defaults are the exact text that shipped before the CMS. An empty DB must render identically to this. */
export const HOME_HERO_DEFAULTS = {
  awardText: "WhatsApp Business API &\nCustomer Engagement Platform",
  titleLine1: "Every Customer Conversation.",
  titleLine2: "One Connected Platform.",
  text:
    "Manage your WhatsApp marketing, customer conversations and business communication from one platform. Launch campaigns, bring your team into a shared inbox, build intelligent chatbots and automate customer interactions with AI GreenTick.",
  primaryLabel: "Get Started",
  demoLabel: "Book a Demo",
  features: [
    { label: "WhatsApp Business API" },
    { label: "Campaigns & Broadcasts" },
    { label: "Shared Inbox" },
    { label: "Chatbots" },
    { label: "AI Automation" },
  ],
};
export type HomeHero = typeof HOME_HERO_DEFAULTS;

export const homeHero: SectionDef<HomeHero> = {
  key: "home.hero",
  label: "Hero",
  page: "Home",
  defaults: HOME_HERO_DEFAULTS,
  fields: [
    { name: "awardText", type: "richtext", label: "Badge text (new line = line break)", min: 1, max: 200 },
    { name: "titleLine1", type: "text", label: "Title, line 1", min: 1, max: 120 },
    { name: "titleLine2", type: "text", label: "Title, line 2", min: 1, max: 120 },
    { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 600 },
    { name: "primaryLabel", type: "text", label: "Primary button label", min: 1, max: 40 },
    { name: "demoLabel", type: "text", label: "Demo button label", min: 1, max: 40 },
    { name: "features", type: "list", label: "Feature chips", max: 8, fields: [{ name: "label", type: "text", label: "Label", min: 1, max: 60 }] },
  ],
};
