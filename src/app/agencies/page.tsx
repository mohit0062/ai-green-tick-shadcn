import type { Metadata } from "next";
import "@/components/pages/agencies.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { AgenciesContent } from "@/components/pages/agencies-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/agencies", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Automation for Marketing Agencies & IT Companies",
  description:
    "Capture Click-to-WhatsApp leads, automate client campaigns, and scale agency recurring revenue.",
};

/** Port of sastik-frontend/agencies.html (original design, shadcn components). */
export default function AgenciesPage() {
  return (
    <LegacyShell scope="gt-pg-agencies">
      <AgenciesContent />
    </LegacyShell>
  );
}
