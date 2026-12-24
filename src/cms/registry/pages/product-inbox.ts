import type { SectionDef } from "@/lib/cms/schema";
import {
  inboxCta,
  inboxEcosystem,
  inboxFaq,
  inboxHero,
  inboxIndustries,
  inboxProblem,
  inboxValue,
  inboxWorkflow,
  inboxWorkspace,
} from "../../sections/product-inbox";

/** Sections of /product/inbox, in page order. Keys: inbox.<section>. (The page shows the closing banner before the questions.) */
export const PRODUCT_INBOX_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  inboxHero,
  inboxProblem,
  inboxValue,
  inboxWorkspace,
  inboxWorkflow,
  inboxIndustries,
  inboxEcosystem,
  inboxCta,
  inboxFaq,
];
