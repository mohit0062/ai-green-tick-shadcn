import type { Metadata } from "next";
import "@/components/product/inbox.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { InboxContent } from "@/components/product/inbox-content";

export const metadata: Metadata = {
  title: "WhatsApp Shared Inbox for Teams",
  description:
    "Manage every customer WhatsApp conversation in one shared team workspace with smart routing, internal notes, and SLA tracking.",
};

/** Port of sastik-frontend/product/inbox/index.html (original design, shadcn components). */
export default function InboxPage() {
  return (
    <LegacyShell scope="gt-p-inbox">
      <InboxContent />
    </LegacyShell>
  );
}
