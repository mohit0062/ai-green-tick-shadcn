import type { SectionDef } from "@/lib/cms/schema";
import { inboxFields, type InboxData } from "./industry-fields";

/** "All your student conversations, one shared inbox": text, a tick list and a picture. */
export const EDUCATION_INBOX_DEFAULTS: InboxData = {
  pill: "",
  title: "All Your Student Conversations. One Shared Inbox.",
  paragraphs: [
    { text: "When multiple counsellors handle enquiries across separate chats and devices, keeping track of conversations becomes difficult." },
    { text: "AI GreenTick helps bring customer conversations together so your team can manage enquiries more systematically." },
  ],
  checks: [
    { text: "Keep conversations organised in a shared inbox." },
    { text: "Help team members respond to incoming enquiries." },
    { text: "Use automated responses for common questions." },
    { text: "Create workflows for repetitive communication." },
    { text: "Make it easier to manage growing enquiry volumes." },
  ],
  closing: "Give your admissions team a simpler way to stay on top of conversations and help prospective students take the next step.",
  image: "/assets/img/feature/education-shared-inbox-tour.gif",
  alt: "Shared inbox demo showing the Teams tab, a selected conversation and its team replies",
  caption: "",
};

export const educationInbox: SectionDef<InboxData> = {
  key: "education.inbox",
  label: "Shared team inbox",
  page: "Education",
  defaults: EDUCATION_INBOX_DEFAULTS,
  fields: inboxFields({ pill: false, caption: false }),
};
