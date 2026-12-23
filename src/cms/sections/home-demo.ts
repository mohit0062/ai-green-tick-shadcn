import type { SectionDef } from "@/lib/cms/schema";

/** Only the heading is editable. The six animated demo tabs and their cards stay in code. */
export const HOME_DEMO_DEFAULTS = {
  eyebrow: "See AI GreenTick in action",
  title: "See How Your WhatsApp Communication Comes Together.",
  lead:
    "Explore how AI GreenTick helps your team manage campaigns, customer conversations and automated workflows from one platform.",
};
export type HomeDemo = typeof HOME_DEMO_DEFAULTS;

export const homeDemo: SectionDef<HomeDemo> = {
  key: "home.demo",
  label: "Product demo (heading)",
  page: "Home",
  defaults: HOME_DEMO_DEFAULTS,
  fields: [
    { name: "eyebrow", type: "text", label: "Eyebrow", min: 1, max: 60 },
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "lead", type: "textarea", label: "Intro paragraph", min: 1, max: 400 },
  ],
};
