import type { SectionDef } from "@/lib/cms/schema";
import {
  chatbotBuilder,
  chatbotCta,
  chatbotEcosystem,
  chatbotFaq,
  chatbotHero,
  chatbotResponses,
  chatbotTriggers,
  chatbotUseCases,
  chatbotWorkspace,
} from "../../sections/product-chatbot";

/** Sections of /product/chatbot, in page order. Keys: chatbot.<section>. */
export const PRODUCT_CHATBOT_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  chatbotHero,
  chatbotWorkspace,
  chatbotBuilder,
  chatbotResponses,
  chatbotTriggers,
  chatbotUseCases,
  chatbotEcosystem,
  chatbotFaq,
  chatbotCta,
];
