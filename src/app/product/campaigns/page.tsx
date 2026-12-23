import type { Metadata } from "next";
import "@/components/product/campaigns.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { CampaignsContent } from "@/components/product/campaigns-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/campaigns", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Marketing Software | Broadcast Campaigns & Bulk Messaging",
  description:
    "Run high-converting WhatsApp broadcast campaigns with 98% open rates, smart segmentation, and real-time ROI tracking.",
};

/** Port of sastik-frontend/product/campaigns/index.html (original design, shadcn components). */
export default function CampaignsPage() {
  return (
    <LegacyShell scope="gt-p-campaigns">
      <CampaignsContent />
    </LegacyShell>
  );
}
