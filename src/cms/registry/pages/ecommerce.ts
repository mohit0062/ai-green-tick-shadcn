import type { SectionDef } from "@/lib/cms/schema";
import { ecommerceHero } from "../../sections/ecommerce-hero";
import { ecommerceSolution } from "../../sections/ecommerce-solution";
import { ecommerceFeatures } from "../../sections/ecommerce-features";
import { ecommerceAudience } from "../../sections/ecommerce-audience";
import { ecommerceJourney } from "../../sections/ecommerce-journey";
import { ecommerceIntegrations } from "../../sections/ecommerce-integrations";
import { ecommerceSupport } from "../../sections/ecommerce-support";
import { ecommerceCta } from "../../sections/ecommerce-cta";

/** Sections of /ecommerce, in page order. Keys: ecommerce.<section>. */
export const ECOMMERCE_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  ecommerceHero,
  ecommerceSolution,
  ecommerceFeatures,
  ecommerceAudience,
  ecommerceJourney,
  ecommerceIntegrations,
  ecommerceSupport,
  ecommerceCta,
];
