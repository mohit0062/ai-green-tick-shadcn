import type { SectionDef } from "@/lib/cms/schema";
import { inboxFields, type InboxData } from "./industry-fields";

/** "One shared inbox": text, a tick list and a picture. */
export const HEALTHCARE_INBOX_DEFAULTS: InboxData = {
  pill: "TEAM COMMUNICATION",
  title: "One Shared Inbox. Better Coordination. Faster Responses.",
  paragraphs: [
    { text: "When patient enquiries are distributed across multiple devices and team members, managing conversations becomes increasingly difficult." },
    { text: "AI GreenTick brings your WhatsApp conversations into a centralised shared inbox, helping your team manage enquiries and coordinate responses more effectively." },
  ],
  checks: [
    { text: "Manage incoming patient enquiries from one shared workspace." },
    { text: "Enable multiple team members to handle conversations." },
    { text: "Use automated responses for frequently asked questions." },
    { text: "Organise repetitive communication through automated workflows." },
    { text: "Improve visibility across ongoing customer conversations." },
  ],
  closing: "Give your administrative and support teams the tools to manage communication more systematically.",
  image: "/assets/img/feature/healthcare-inbox.gif",
  alt: "Demo clinic inbox opens a consultation enquiry and shows the appointment desk assigned to respond",
  caption: "Sample clinic conversations",
};

export const healthcareInbox: SectionDef<InboxData> = {
  key: "healthcare.inbox",
  label: "Shared team inbox",
  page: "Healthcare",
  defaults: HEALTHCARE_INBOX_DEFAULTS,
  fields: inboxFields({ pill: true, caption: true }),
};
