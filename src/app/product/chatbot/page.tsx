import type { Metadata } from "next";
import "@/components/product/chatbot.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { ChatbotContent } from "@/components/product/chatbot-content";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import {
  CHATBOT_BUILDER_DEFAULTS,
  CHATBOT_CTA_DEFAULTS,
  CHATBOT_ECOSYSTEM_DEFAULTS,
  CHATBOT_FAQ_DEFAULTS,
  CHATBOT_HERO_DEFAULTS,
  CHATBOT_RESPONSES_DEFAULTS,
  CHATBOT_TRIGGERS_DEFAULTS,
  CHATBOT_USECASES_DEFAULTS,
  CHATBOT_WORKSPACE_DEFAULTS,
} from "@/cms/sections/product-chatbot";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/chatbot", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Chatbot Builder & AI Automation Software",
  description:
    "Build no-code WhatsApp chatbots and AI automation flows to qualify leads, answer FAQs, and book appointments 24/7.",
};

/** Port of sastik-frontend/product/chatbot/index.html (original design, shadcn components). Text comes from the CMS sections chatbot.*. */
export default async function ChatbotPage() {
  const [hero, workspace, builder, responses, triggers, useCases, ecosystem, faq, cta] = await Promise.all([
    getSection("chatbot.hero", CHATBOT_HERO_DEFAULTS),
    getSection("chatbot.workspace", CHATBOT_WORKSPACE_DEFAULTS),
    getSection("chatbot.builder", CHATBOT_BUILDER_DEFAULTS),
    getSection("chatbot.responses", CHATBOT_RESPONSES_DEFAULTS),
    getSection("chatbot.triggers", CHATBOT_TRIGGERS_DEFAULTS),
    getSection("chatbot.use-cases", CHATBOT_USECASES_DEFAULTS),
    getSection("chatbot.ecosystem", CHATBOT_ECOSYSTEM_DEFAULTS),
    getSection("chatbot.faq", CHATBOT_FAQ_DEFAULTS),
    getSection("chatbot.cta", CHATBOT_CTA_DEFAULTS),
  ]);
  return (
    <LegacyShell scope="gt-p-chatbot">
      <ChatbotContent d={{ hero, workspace, builder, responses, triggers, useCases, ecosystem, faq, cta }} />
    </LegacyShell>
  );
}
