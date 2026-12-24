import type { Metadata } from "next";
import "@/components/product/inbox.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { InboxContent } from "@/components/product/inbox-content";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import {
  INBOX_CTA_DEFAULTS,
  INBOX_ECOSYSTEM_DEFAULTS,
  INBOX_FAQ_DEFAULTS,
  INBOX_HERO_DEFAULTS,
  INBOX_INDUSTRIES_DEFAULTS,
  INBOX_PROBLEM_DEFAULTS,
  INBOX_VALUE_DEFAULTS,
  INBOX_WORKFLOW_DEFAULTS,
  INBOX_WORKSPACE_DEFAULTS,
} from "@/cms/sections/product-inbox";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/inbox", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Shared Inbox for Teams",
  description:
    "Manage every customer WhatsApp conversation in one shared team workspace with smart routing, internal notes, and SLA tracking.",
};

/** Port of sastik-frontend/product/inbox/index.html (original design, shadcn components). Text comes from the CMS sections inbox.*. */
export default async function InboxPage() {
  const [hero, problem, value, workspace, workflow, industries, ecosystem, faq, cta] = await Promise.all([
    getSection("inbox.hero", INBOX_HERO_DEFAULTS),
    getSection("inbox.problem", INBOX_PROBLEM_DEFAULTS),
    getSection("inbox.value", INBOX_VALUE_DEFAULTS),
    getSection("inbox.workspace", INBOX_WORKSPACE_DEFAULTS),
    getSection("inbox.workflow", INBOX_WORKFLOW_DEFAULTS),
    getSection("inbox.industries", INBOX_INDUSTRIES_DEFAULTS),
    getSection("inbox.ecosystem", INBOX_ECOSYSTEM_DEFAULTS),
    getSection("inbox.faq", INBOX_FAQ_DEFAULTS),
    getSection("inbox.cta", INBOX_CTA_DEFAULTS),
  ]);
  return (
    <LegacyShell scope="gt-p-inbox">
      <InboxContent d={{ hero, problem, value, workspace, workflow, industries, ecosystem, faq, cta }} />
    </LegacyShell>
  );
}
