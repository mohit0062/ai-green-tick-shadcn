import type { SectionDef } from "@/lib/cms/schema";

/** Title and line under it at the top of /team. */
export const TEAM_HERO_DEFAULTS = {
  title: "Experts Driving Growth",
  description: "A team that’s focused on your success",
};
export type TeamHero = typeof TEAM_HERO_DEFAULTS;

export const teamHero: SectionDef<TeamHero> = {
  key: "team.hero",
  label: "Top of the page",
  page: "Team",
  defaults: TEAM_HERO_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 120 },
    { name: "description", type: "text", label: "Line under the title", min: 1, max: 200 },
  ],
};
