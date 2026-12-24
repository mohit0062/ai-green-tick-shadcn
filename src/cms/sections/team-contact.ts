import type { SectionDef } from "@/lib/cms/schema";

/** The two email boxes at the bottom of /team. */
export const TEAM_CONTACT_DEFAULTS = {
  supportLabel: "Email Support",
  supportEmail: "contact@aigreentick.com",
  salesLabel: "Sales Assistance",
  salesEmail: "sales@aigreentick.com",
};
export type TeamContact = typeof TEAM_CONTACT_DEFAULTS;

export const teamContact: SectionDef<TeamContact> = {
  key: "team.contact",
  label: "Email boxes",
  page: "Team",
  defaults: TEAM_CONTACT_DEFAULTS,
  fields: [
    { name: "supportLabel", type: "text", label: "Box 1 title", min: 1, max: 80 },
    { name: "supportEmail", type: "text", label: "Box 1 email address", min: 3, max: 120 },
    { name: "salesLabel", type: "text", label: "Box 2 title", min: 1, max: 80 },
    { name: "salesEmail", type: "text", label: "Box 2 email address", min: 3, max: 120 },
  ],
};
