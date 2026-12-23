import type { Metadata } from "next";
import "@/components/product/chatbot.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { ChatbotContent } from "@/components/product/chatbot-content";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/product/chatbot", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "WhatsApp Chatbot Builder & AI Automation Software",
  description:
    "Build no-code WhatsApp chatbots and AI automation flows to qualify leads, answer FAQs, and book appointments 24/7.",
};

/** Port of sastik-frontend/product/chatbot/index.html (original design, shadcn components). */
export default function ChatbotPage() {
  return (
    <LegacyShell scope="gt-p-chatbot">
      <ChatbotContent />
    </LegacyShell>
  );
}
