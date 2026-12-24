import type { SectionDef } from "@/lib/cms/schema";
import { educationHero } from "../../sections/education-hero";
import { educationSolution } from "../../sections/education-solution";
import { educationFeatures } from "../../sections/education-features";
import { educationJourney } from "../../sections/education-journey";
import { educationAudience } from "../../sections/education-audience";
import { educationFollowups } from "../../sections/education-followups";
import { educationInbox } from "../../sections/education-inbox";
import { educationSupport } from "../../sections/education-support";
import { educationCta } from "../../sections/education-cta";

/** Sections of /education, in page order. Keys: education.<section>. */
export const EDUCATION_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  educationHero,
  educationSolution,
  educationFeatures,
  educationJourney,
  educationAudience,
  educationFollowups,
  educationInbox,
  educationSupport,
  educationCta,
];
