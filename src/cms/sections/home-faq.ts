import type { SectionDef } from "@/lib/cms/schema";

/**
 * Answer markup: **text** gives the highlighted word (the "Yes." in some answers), [label](/path) gives a link.
 * No other markup. The first item opens by default.
 */
export const HOME_FAQ_DEFAULTS = {
  title: "Frequently Asked Questions About AI GreenTick.",
  image: "/assets/img/pricing/img01.png",
  chatImage: "/assets/img/pricing/faq-chat.png",
  items: [
    {
      q: "What is AI GreenTick?",
      a: "AI GreenTick is a WhatsApp Business API and customer communication platform that helps businesses manage campaigns, customer conversations, chatbots and messaging workflows from one place.",
    },
    {
      q: "What is the WhatsApp Business API?",
      a: "The WhatsApp Business API, also known as the WhatsApp Business Platform, enables businesses to manage customer communication at scale through software, team inboxes, approved messaging templates and automation.",
    },
    {
      q: "How is the WhatsApp Business API different from the WhatsApp Business App?",
      a: "The WhatsApp Business App is designed primarily for smaller businesses managing conversations directly through the app. The API enables businesses to connect WhatsApp with software platforms for team-based communication, campaigns and automation.",
    },
    {
      q: "Can I use my existing WhatsApp number?",
      a: "An eligible existing number may be connected or migrated to the WhatsApp Business API. Our team can help you understand the eligibility requirements and migration process.",
    },
    {
      q: "Does AI GreenTick help with WhatsApp API setup?",
      a: "**Yes.** You can complete the setup yourself or get assistance from our team with account creation, number verification and onboarding. There is no separate setup assistance fee.",
    },
    {
      q: "Can I send WhatsApp campaigns and broadcasts?",
      a: "AI GreenTick provides campaign and broadcast capabilities for business communication. Businesses must follow WhatsApp's messaging policies, obtain the required customer consent and use approved templates where applicable.",
    },
    {
      q: "Can I build WhatsApp chatbots without coding?",
      a: "**Yes.** AI GreenTick's visual chatbot builder supports drag-and-drop blocks, interactive messages, conditional branching and AI-generated responses.",
    },
    {
      q: "Can a chatbot conversation be transferred to a human agent?",
      a: "**Yes.** When a customer requests human assistance or a conversation requires personal attention, the chatbot can hand over the conversation to a human agent through the Shared Team Inbox.",
    },
    {
      q: "Do I need technical knowledge to use AI GreenTick?",
      a: "The chatbot builder and communication workflows are designed to be managed through a visual interface. Our team can also assist with WhatsApp API onboarding.",
    },
    {
      q: "How much does AI GreenTick cost?",
      a: "AI GreenTick offers subscription plans and its own messaging pricing. Visit the [pricing page](/pricing) for the latest subscription details and applicable messaging rates.",
    },
  ],
};
export type HomeFaq = typeof HOME_FAQ_DEFAULTS;

export const homeFaq: SectionDef<HomeFaq> = {
  key: "home.faq",
  label: "FAQ",
  page: "Home",
  defaults: HOME_FAQ_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    { name: "image", type: "image", label: "Side picture (background)" },
    { name: "chatImage", type: "image", label: "Side picture (floating chat card)" },
    {
      name: "items",
      type: "list",
      label: "Questions",
      max: 30,
      fields: [
        { name: "q", type: "text", label: "Question", min: 1, max: 200 },
        { name: "a", type: "textarea", label: "Answer. **word** = highlighted word, [label](/path) = link", min: 1, max: 1500 },
      ],
    },
  ],
};
