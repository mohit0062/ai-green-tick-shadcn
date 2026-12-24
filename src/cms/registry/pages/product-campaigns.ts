import type { SectionDef } from "@/lib/cms/schema";
import {
  campaignsAudience,
  campaignsCta,
  campaignsFaq,
  campaignsHero,
  campaignsJourney,
  campaignsObjectives,
  campaignsRelevance,
  campaignsWorkspace,
} from "../../sections/product-campaigns";

/** Sections of /product/campaigns, in page order. Keys: campaigns.<section>. */
export const PRODUCT_CAMPAIGNS_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  campaignsHero,
  campaignsAudience,
  campaignsObjectives,
  campaignsWorkspace,
  campaignsRelevance,
  campaignsJourney,
  campaignsFaq,
  campaignsCta,
];
