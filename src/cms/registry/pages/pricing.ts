import type { SectionDef } from "@/lib/cms/schema";
import { pricingCards } from "../../sections/pricing-cards";
import { pricingCosts } from "../../sections/pricing-costs";
import { pricingCta } from "../../sections/pricing-cta";
import { pricingCustom } from "../../sections/pricing-custom";
import { pricingFaq } from "../../sections/pricing-faq";
import { pricingHero } from "../../sections/pricing-hero";
import { pricingPlans } from "../../sections/pricing-plans";
import { pricingSetup } from "../../sections/pricing-setup";

/** Sections of /pricing. Keys: pricing.<section>. */
export const PRICING_SECTIONS: SectionDef<any>[] = [pricingHero, pricingPlans, pricingCards, pricingCosts, pricingCustom, pricingSetup, pricingFaq, pricingCta]; // eslint-disable-line @typescript-eslint/no-explicit-any
