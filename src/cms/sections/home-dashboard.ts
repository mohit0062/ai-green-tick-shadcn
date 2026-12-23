import type { SectionDef } from "@/lib/cms/schema";

/** Defaults are the exact text and images that shipped before the CMS. An empty DB must render identically. */
export const HOME_DASHBOARD_DEFAULTS = {
  tabs: [
    { label: "Campaign management", icon: "/assets/img/icon/das_icon01.svg", image: "/assets/img/dashboard/greentick-01.webp" },
    { label: "Shared conversations", icon: "/assets/img/icon/das_icon04.svg", image: "/assets/img/dashboard/greentick-04.webp" },
    { label: "Chatbot flow builder", icon: "/assets/img/icon/das_icon05.svg", image: "/assets/img/dashboard/chatbot-triggers.webp" },
    { label: "Customer contacts", icon: "/assets/img/icon/das_icon02.svg", image: "/assets/img/dashboard/inbox-overview.webp" },
  ],
};
export type HomeDashboard = typeof HOME_DASHBOARD_DEFAULTS;

export const homeDashboard: SectionDef<HomeDashboard> = {
  key: "home.dashboard",
  label: "Dashboard tabs",
  page: "Home",
  defaults: HOME_DASHBOARD_DEFAULTS,
  fields: [
    {
      name: "tabs",
      type: "list",
      label: "Tabs (auto-rotate in this order)",
      max: 8,
      fields: [
        { name: "label", type: "text", label: "Tab label", min: 1, max: 60 },
        { name: "icon", type: "image", label: "Tab icon" },
        { name: "image", type: "image", label: "Dashboard screenshot" },
      ],
    },
  ],
};
