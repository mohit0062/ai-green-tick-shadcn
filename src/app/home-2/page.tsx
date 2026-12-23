import type { Metadata } from "next";
import "@/components/pages/home-2.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { Home2Content } from "@/components/pages/home-2-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/home-2", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Platform Overview",
  description:
    "Explore the complete AI GreenTick WhatsApp Business & FinTech communication suite.",
};

/** Port of sastik-frontend/home-2.html (original design, shadcn components). */
export default function Home2Page() {
  return (
    <LegacyShell scope="gt-pg-home-2">
      <Home2Content />
    </LegacyShell>
  );
}
