import type { Metadata } from "next";
import "@/components/product/whatsapp-api.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { WhatsAppApiContent } from "@/components/product/whatsapp-api-content";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import {
  WAPI_BENEFITS_DEFAULTS,
  WAPI_COMPARISON_DEFAULTS,
  WAPI_CTA_DEFAULTS,
  WAPI_FAQ_DEFAULTS,
  WAPI_HERO_DEFAULTS,
  WAPI_ONBOARDING_DEFAULTS,
  WAPI_OPPORTUNITY_DEFAULTS,
  WAPI_SETUP_DEFAULTS,
  WAPI_TOOLS_DEFAULTS,
} from "@/cms/sections/product-whatsapp-api";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/whatsapp-api", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Business API Platform & Provider",
  description:
    "Official Meta WhatsApp Business API platform to connect, communicate, and grow with 99.9% uptime and Green Tick verification.",
};

/** Port of sastik-frontend/product/whatsapp-api/index.html (original design, shadcn components). Text comes from the CMS sections whatsapp-api.*. */
export default async function WhatsAppApiPage() {
  const [hero, opportunity, benefits, comparison, setup, tools, onboarding, faq, cta] = await Promise.all([
    getSection("whatsapp-api.hero", WAPI_HERO_DEFAULTS),
    getSection("whatsapp-api.opportunity", WAPI_OPPORTUNITY_DEFAULTS),
    getSection("whatsapp-api.benefits", WAPI_BENEFITS_DEFAULTS),
    getSection("whatsapp-api.comparison", WAPI_COMPARISON_DEFAULTS),
    getSection("whatsapp-api.setup", WAPI_SETUP_DEFAULTS),
    getSection("whatsapp-api.tools", WAPI_TOOLS_DEFAULTS),
    getSection("whatsapp-api.onboarding", WAPI_ONBOARDING_DEFAULTS),
    getSection("whatsapp-api.faq", WAPI_FAQ_DEFAULTS),
    getSection("whatsapp-api.cta", WAPI_CTA_DEFAULTS),
  ]);
  return (
    <LegacyShell scope="gt-p-api">
      <WhatsAppApiContent d={{ hero, opportunity, benefits, comparison, setup, tools, onboarding, faq, cta }} />
    </LegacyShell>
  );
}
