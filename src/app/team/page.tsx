import type { Metadata } from "next";
import "@/components/pages/team.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { TeamContent } from "@/components/pages/team-content";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import { TEAM_HERO_DEFAULTS } from "@/cms/sections/team-hero";
import { TEAM_MEMBERS_DEFAULTS } from "@/cms/sections/team-members";
import { TEAM_CONTACT_DEFAULTS } from "@/cms/sections/team-contact";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/team", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Our Team",
  description: "Meet the builders, engineers, and customer growth specialists behind AI GreenTick.",
};

/** Text, photos and emails come from the CMS sections team.hero, team.members and team.contact (defaults = the original page). */
export default async function TeamPage() {
  const [hero, members, contact] = await Promise.all([
    getSection("team.hero", TEAM_HERO_DEFAULTS),
    getSection("team.members", TEAM_MEMBERS_DEFAULTS),
    getSection("team.contact", TEAM_CONTACT_DEFAULTS),
  ]);
  return (
    <LegacyShell scope="gt-pg-team" frame={false}>
      <TeamContent hero={hero} members={members} contact={contact} />
    </LegacyShell>
  );
}
