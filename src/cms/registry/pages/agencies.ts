import type { SectionDef } from "@/lib/cms/schema";
import { agenciesHero } from "../../sections/agencies-hero";
import { agenciesSolution } from "../../sections/agencies-solution";
import { agenciesAudience } from "../../sections/agencies-audience";
import { agenciesTechnology } from "../../sections/agencies-technology";
import { agenciesFeatures } from "../../sections/agencies-features";
import { agenciesJourney } from "../../sections/agencies-journey";
import { agenciesSupport } from "../../sections/agencies-support";
import { agenciesCta } from "../../sections/agencies-cta";

/** Sections of /agencies, in page order. Keys: agencies.<section>. */
export const AGENCIES_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  agenciesHero,
  agenciesSolution,
  agenciesAudience,
  agenciesTechnology,
  agenciesFeatures,
  agenciesJourney,
  agenciesSupport,
  agenciesCta,
];
