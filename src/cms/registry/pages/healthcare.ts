import type { SectionDef } from "@/lib/cms/schema";
import { healthcareHero } from "../../sections/healthcare-hero";
import { healthcareSolution } from "../../sections/healthcare-solution";
import { healthcareFeatures } from "../../sections/healthcare-features";
import { healthcareAudience } from "../../sections/healthcare-audience";
import { healthcareAutomation } from "../../sections/healthcare-automation";
import { healthcareInbox } from "../../sections/healthcare-inbox";
import { healthcareSupport } from "../../sections/healthcare-support";
import { healthcareCta } from "../../sections/healthcare-cta";

/** Sections of /healthcare, in page order. Keys: healthcare.<section>. */
export const HEALTHCARE_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  healthcareHero,
  healthcareSolution,
  healthcareFeatures,
  healthcareAudience,
  healthcareAutomation,
  healthcareInbox,
  healthcareSupport,
  healthcareCta,
];
