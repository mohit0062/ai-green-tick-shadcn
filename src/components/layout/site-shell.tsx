"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LeadTracker } from "@/components/site/lead-tracker";

/** Public chrome (header, footer, floating WhatsApp button). The /admin area renders without it. */
export function SiteShell({ header, footer, floating, children }: { header: ReactNode; footer: ReactNode; floating: ReactNode; children: ReactNode }) {
  const path = usePathname();
  if (path === "/admin" || path.startsWith("/admin/")) return <>{children}</>;
  return (
    <>
      {header}
      <main className="flex-1 xb-line-pattern">{children}</main>
      {footer}
      {floating}
      <LeadTracker />
    </>
  );
}
