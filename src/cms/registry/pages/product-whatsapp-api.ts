import type { SectionDef } from "@/lib/cms/schema";
import {
  wapiBenefits,
  wapiComparison,
  wapiCta,
  wapiFaq,
  wapiHero,
  wapiOnboarding,
  wapiOpportunity,
  wapiSetup,
  wapiTools,
} from "../../sections/product-whatsapp-api";

/** Sections of /product/whatsapp-api, in page order. Keys: whatsapp-api.<section>. */
export const PRODUCT_WHATSAPP_API_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  wapiHero,
  wapiOpportunity,
  wapiBenefits,
  wapiComparison,
  wapiSetup,
  wapiTools,
  wapiOnboarding,
  wapiFaq,
  wapiCta,
];
