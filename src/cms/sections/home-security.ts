import type { SectionDef } from "@/lib/cms/schema";

/** Title, number and tag text. The globe video, logo strip and floating shapes stay in code. */
export const HOME_SECURITY_DEFAULTS = {
  title: "Enterprise Security & Scale",
  number: "300+",
  tag: "trusted brands",
};
export type HomeSecurity = typeof HOME_SECURITY_DEFAULTS;

export const homeSecurity: SectionDef<HomeSecurity> = {
  key: "home.security",
  label: "Security and scale",
  page: "Home",
  defaults: HOME_SECURITY_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "number", type: "text", label: "Big number", min: 1, max: 20 },
    { name: "tag", type: "text", label: "Tag next to the number", min: 1, max: 60 },
  ],
};
