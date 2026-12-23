import type { Metadata } from "next";
import "@/components/pages/book-a-demo.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { BookADemoContent } from "@/components/pages/book-a-demo-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/book-a-demo", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Book a Personalised Demo",
  description:
    "Book a personalised demo of AI GreenTick. Discover how to manage WhatsApp customer conversations, launch campaigns, automate enquiries and unify your team inbox.",
};

/** Port of sastik-frontend/book-a-demo.html (original design, shadcn components). */
export default function BookADemoPage() {
  return (
    <LegacyShell scope="gt-pg-book-a-demo" frame={false}>
      <BookADemoContent />
    </LegacyShell>
  );
}
