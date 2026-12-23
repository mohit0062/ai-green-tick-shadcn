import type { Metadata } from "next";
import "@/components/pages/education.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { EducationContent } from "@/components/pages/education-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/education", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp for Education & Admissions",
  description:
    "Turn student enquiries into enrolments with automated WhatsApp admissions bots, counseling reminders, and fee alerts.",
};

/** Port of sastik-frontend/education.html (original design, shadcn components). */
export default function EducationPage() {
  return (
    <LegacyShell scope="gt-pg-education">
      <EducationContent />
    </LegacyShell>
  );
}
