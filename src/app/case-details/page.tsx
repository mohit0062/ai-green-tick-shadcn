import type { Metadata } from "next";
import "@/components/pages/case-details.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { CaseDetailsContent } from "@/components/pages/case-details-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/case-details", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Customer Story",
  description: "How a fast-growing D2C brand scaled WhatsApp revenue by 4.2x with AI GreenTick.",
};

/** Port of sastik-frontend/case-details.html (original design, shadcn components). */
export default function CaseDetailsPage() {
  return (
    <LegacyShell scope="gt-pg-case-details" frame={false}>
      <CaseDetailsContent />
    </LegacyShell>
  );
}
