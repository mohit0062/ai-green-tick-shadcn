import type { SectionDef } from "@/lib/cms/schema";

/** Title and the three feature labels. The hub diagram (logos and lines) has fixed pixel positions and stays in code. */
export const HOME_INTEGRATIONS_DEFAULTS = {
  title: "Connect WhatsApp to the Tools Your Business Uses.",
  features: [
    { label: "Real time sync" },
    { label: "Map all customer and team data" },
    { label: "Choose sync direction" },
  ],
};
export type HomeIntegrations = typeof HOME_INTEGRATIONS_DEFAULTS;

export const homeIntegrations: SectionDef<HomeIntegrations> = {
  key: "home.integrations",
  label: "Integrations",
  page: "Home",
  defaults: HOME_INTEGRATIONS_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    {
      name: "features",
      type: "list",
      label: "Feature labels (icons follow the position, 3 icons in code)",
      max: 3,
      fields: [{ name: "label", type: "text", label: "Label", min: 1, max: 80 }],
    },
  ],
};
