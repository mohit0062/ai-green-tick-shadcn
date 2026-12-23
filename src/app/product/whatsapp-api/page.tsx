import type { Metadata } from "next";
import "@/components/product/whatsapp-api.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { WhatsAppApiContent } from "@/components/product/whatsapp-api-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/whatsapp-api", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Business API Platform & Provider",
  description:
    "Official Meta WhatsApp Business API platform to connect, communicate, and grow with 99.9% uptime and Green Tick verification.",
};

/** Port of sastik-frontend/product/whatsapp-api/index.html (original design, shadcn components). */
export default function WhatsAppApiPage() {
  return (
    <LegacyShell scope="gt-p-api">
      <WhatsAppApiContent />
    </LegacyShell>
  );
}
