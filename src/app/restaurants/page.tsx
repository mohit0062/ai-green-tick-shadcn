import type { Metadata } from "next";
import "@/components/pages/restaurants.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { RestaurantsContent } from "@/components/pages/restaurants-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/restaurants", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Automation for Restaurants",
  description:
    "Turn conversations into direct orders, manage table bookings, and run zero-commission loyalty campaigns on WhatsApp.",
};

/** Port of sastik-frontend/restaurants.html (original design, shadcn components). */
export default function RestaurantsPage() {
  return (
    <LegacyShell scope="gt-pg-restaurants">
      <RestaurantsContent />
    </LegacyShell>
  );
}
