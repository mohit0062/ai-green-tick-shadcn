import type { Metadata } from "next";
import "@/components/pages/home-2.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { Home2Content } from "@/components/pages/home-2-content";

export const metadata: Metadata = {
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
