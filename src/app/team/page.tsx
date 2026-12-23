import type { Metadata } from "next";
import "@/components/pages/team.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { TeamContent } from "@/components/pages/team-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/team", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Our Team",
  description: "Meet the builders, engineers, and customer growth specialists behind AI GreenTick.",
};

/** Port of sastik-frontend/team.html (original design, shadcn components). */
export default function TeamPage() {
  return (
    <LegacyShell scope="gt-pg-team" frame={false}>
      <TeamContent />
    </LegacyShell>
  );
}
