import type { SectionDef } from "@/lib/cms/schema";
import { teamHero } from "../../sections/team-hero";
import { teamMembers } from "../../sections/team-members";
import { teamContact } from "../../sections/team-contact";

/** Sections of /team, in page order. Keys: team.<section>. */
export const TEAM_SECTIONS: SectionDef<any>[] = [teamHero, teamMembers, teamContact]; // eslint-disable-line @typescript-eslint/no-explicit-any
