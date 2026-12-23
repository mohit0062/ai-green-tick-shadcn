import type { Metadata } from "next";
import "@/components/pages/healthcare.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { HealthcareContent } from "@/components/pages/healthcare-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/healthcare", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Business Platform for Healthcare",
  description:
    "Simplify patient communication, automate appointment reminders, and share lab reports securely on WhatsApp.",
};

/** Port of sastik-frontend/healthcare.html (original design, shadcn components). */
export default function HealthcarePage() {
  return (
    <LegacyShell scope="gt-pg-healthcare">
      <HealthcareContent />
    </LegacyShell>
  );
}
