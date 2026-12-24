import type { Metadata } from "next";
import "@/components/product/campaigns.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { CampaignsContent } from "@/components/product/campaigns-content";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import {
  CAMPAIGNS_AUDIENCE_DEFAULTS,
  CAMPAIGNS_CTA_DEFAULTS,
  CAMPAIGNS_FAQ_DEFAULTS,
  CAMPAIGNS_HERO_DEFAULTS,
  CAMPAIGNS_JOURNEY_DEFAULTS,
  CAMPAIGNS_OBJECTIVES_DEFAULTS,
  CAMPAIGNS_RELEVANCE_DEFAULTS,
  CAMPAIGNS_WORKSPACE_DEFAULTS,
} from "@/cms/sections/product-campaigns";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/campaigns", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Marketing Software | Broadcast Campaigns & Bulk Messaging",
  description:
    "Run high-converting WhatsApp broadcast campaigns with 98% open rates, smart segmentation, and real-time ROI tracking.",
};

/** Port of sastik-frontend/product/campaigns/index.html (original design, shadcn components). Text comes from the CMS sections campaigns.*. */
export default async function CampaignsPage() {
  const [hero, audience, objectives, workspace, relevance, journey, faq, cta] = await Promise.all([
    getSection("campaigns.hero", CAMPAIGNS_HERO_DEFAULTS),
    getSection("campaigns.audience", CAMPAIGNS_AUDIENCE_DEFAULTS),
    getSection("campaigns.objectives", CAMPAIGNS_OBJECTIVES_DEFAULTS),
    getSection("campaigns.workspace", CAMPAIGNS_WORKSPACE_DEFAULTS),
    getSection("campaigns.relevance", CAMPAIGNS_RELEVANCE_DEFAULTS),
    getSection("campaigns.journey", CAMPAIGNS_JOURNEY_DEFAULTS),
    getSection("campaigns.faq", CAMPAIGNS_FAQ_DEFAULTS),
    getSection("campaigns.cta", CAMPAIGNS_CTA_DEFAULTS),
  ]);
  return (
    <LegacyShell scope="gt-p-campaigns">
      <CampaignsContent d={{ hero, audience, objectives, workspace, relevance, journey, faq, cta }} />
    </LegacyShell>
  );
}
