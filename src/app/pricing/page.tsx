import type { Metadata } from "next";
import "@/components/pages/pricing.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { PricingContent } from "@/components/pages/pricing-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/pricing", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Business API Pricing & Plans",
  description:
    "Explore AI GreenTick pricing plans for WhatsApp Business API, broadcasts, chatbot automation, shared inbox, AI-powered messaging and customer engagement. Find the right plan for your business.",
};

/** Port of sastik-frontend/pricing.html (original design, shadcn components). */
export default function PricingPage() {
  return (
    <LegacyShell scope="gt-pg-pricing" frame={false}>
      <PricingContent />
    </LegacyShell>
  );
}
