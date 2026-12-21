import type { Metadata } from "next";
import "@/components/pages/whatsapp.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { WhatsappContent } from "@/components/pages/whatsapp-content";

export const metadata: Metadata = {
  title: "E-commerce & Retail",
  description:
    "Official WhatsApp Business API automation, smart chatbots, and broadcast marketing built for modern growth teams.",
};

/** Port of sastik-frontend/whatsapp.html (original design, shadcn components). */
export default function WhatsappPage() {
  return (
    <LegacyShell scope="gt-pg-whatsapp">
      <WhatsappContent />
    </LegacyShell>
  );
}
