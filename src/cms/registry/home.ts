import type { SectionDef } from "@/lib/cms/schema";
import { homeHero } from "../sections/home-hero";
import { homeDashboard } from "../sections/home-dashboard";
import { homeBrands } from "../sections/home-brands";
import { homeChallenge } from "../sections/home-challenge";
import { homeFeatures } from "../sections/home-features";
import { homeSecurity } from "../sections/home-security";
import { homeProcess } from "../sections/home-process";
import { homeIndustries } from "../sections/home-industries";
import { homeJourney } from "../sections/home-journey";
import { homeDemo } from "../sections/home-demo";
import { homeIntegrations } from "../sections/home-integrations";
import { homeStories } from "../sections/home-stories";
import { homePricing } from "../sections/home-pricing";
import { homeFaq } from "../sections/home-faq";
import { homeCta } from "../sections/home-cta";
import { homeTransactions } from "../sections/home-transactions";

/** Home page sections, in page order (key: home.<section>). */
export const HOME_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  homeHero,
  homeDashboard,
  homeBrands,
  homeChallenge,
  homeFeatures,
  homeSecurity,
  homeProcess,
  homeIndustries,
  homeJourney,
  homeDemo,
  homeIntegrations,
  homeStories,
  homePricing,
  homeFaq,
  homeCta,
  homeTransactions,
];
