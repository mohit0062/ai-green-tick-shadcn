import type { SectionDef } from "@/lib/cms/schema";

/** The team cards, in order. The LinkedIn icon on each card is not a link yet (no URLs were given). */
export const TEAM_MEMBERS_DEFAULTS = {
  alt: "AI GreenTick team member",
  members: [
    { image: "/assets/img/team/team-img01.png", name: "Michael", role: "Chief Technology Officer (CTO)" },
    { image: "/assets/img/team/team-img02.png", name: "Liam", role: "Chief Technology Officer (CTO)" },
    { image: "/assets/img/team/team-img03.png", name: "Noah", role: "DevOps Engineer" },
    { image: "/assets/img/team/team-img04.png", name: "Robinson", role: "Senior Frontend Developer" },
    { image: "/assets/img/team/team-img05.png", name: "Turner", role: "Customer Success Manager" },
    { image: "/assets/img/team/team-img06.png", name: "Phillips", role: "Customer Experience Specialist" },
    { image: "/assets/img/team/img07.png", name: "Reed", role: "UI/UX Designer" },
    { image: "/assets/img/team/team-img08.png", name: "Emma", role: "Head of Product Design" },
  ],
};
export type TeamMembers = typeof TEAM_MEMBERS_DEFAULTS;

export const teamMembers: SectionDef<TeamMembers> = {
  key: "team.members",
  label: "Team members",
  page: "Team",
  defaults: TEAM_MEMBERS_DEFAULTS,
  fields: [
    { name: "alt", type: "text", label: "Photo description for every card (alt text)", min: 0, max: 200 },
    {
      name: "members",
      type: "list",
      label: "People",
      max: 40,
      fields: [
        { name: "image", type: "image", label: "Photo" },
        { name: "name", type: "text", label: "Name", min: 1, max: 80 },
        { name: "role", type: "text", label: "Job title", min: 1, max: 120 },
      ],
    },
  ],
};
