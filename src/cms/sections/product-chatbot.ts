import {
  CARD_FIELDS,
  HEAD_FIELDS,
  PRODUCT_CTA_FIELDS,
  PRODUCT_FAQ_FIELDS,
  PRODUCT_HERO_FIELDS,
  SIGNUP_HREF,
  def,
  type ProductCtaData,
  type ProductFaqData,
  type ProductHeroData,
} from "./product-shared";

const PAGE = "Chatbot";

export const CHATBOT_HERO_DEFAULTS: ProductHeroData = {
  title: "WhatsApp chatbot builder & AI automation",
  highlight: "AI automation",
  description:
    "Create intelligent WhatsApp chatbots that automate enquiries, guide customers through interactive journeys and answer questions with AI-generated responses.",
  note: "",
  intro: [
    { text: "Build your workflows visually, personalise conversation paths and bring your team into the conversation whenever human assistance is needed." },
  ],
  bubble: "Hi! I can track your order, share prices or connect you to our team.",
  statValue: "24/7",
  statLabel: "Instant bot replies",
  photo: "/assets/img/products/hero-chatbot.webp",
  photoAlt: "Skincare brand owner relaxing with chai while the chatbot replies",
  image: "/assets/img/dashboard/greentick-05-hero.webp",
  imageAlt: "AI GreenTick Chatbot Manager with chatbot tools and templates",
  primary: "",
  secondary: "Book a Demo",
  secondaryHref: "/book-a-demo",
};

export const CHATBOT_WORKSPACE_DEFAULTS = {
  title: "Build, automate and hand over conversations",
  items: [
    { title: "Visual Flow Builder", text: "Create chatbot workflows using drag-and-drop functionality and predefined blocks. Design multi-step customer journeys without writing code.", image: "/assets/img/feature/agency-chatbot.webp", alt: "Visual chatbot builder" },
    { title: "Conditional Automation", text: "Build different conversation paths based on customer responses and configured conditions. Make every interaction more relevant to the customer's requirements.", image: "/assets/img/feature/reference-bot.jpg", alt: "Chatbot trigger options" },
    { title: "AI-Powered Responses", text: "Go beyond predefined replies. Use AI-generated responses to address customer questions and support more natural conversations.", image: "/assets/img/feature/education-chatbot-detail.webp", alt: "Chatbot interaction blocks" },
    { title: "Human Agent Handover", text: "Connect customers with your sales or support team when they request personal assistance or an enquiry requires human attention.", image: "/assets/img/feature/agency-inbox.webp", alt: "Shared Team Inbox assignment view" },
  ],
};
export type ChatbotWorkspace = typeof CHATBOT_WORKSPACE_DEFAULTS;

export const CHATBOT_BUILDER_DEFAULTS = {
  eyebrow: "Visual Flow Builder",
  title: "Build customer journeys with the visual Flow Builder",
  text: "Turn your business processes into automated customer journeys. Arrange predefined blocks and connect conversation steps to decide exactly how customers move through your chatbot.",
  items: [
    { title: "Drag-and-drop workflow creation", text: "Build and connect conversation blocks visually." },
    { title: "Predefined blocks", text: "Use message and interaction elements to create workflows efficiently." },
    { title: "Conditional branching", text: "Route customers down different paths based on their responses." },
    { title: "Multi-step conversations", text: "Combine messages, questions, menus and inputs into full journeys." },
  ],
};
export type ChatbotBuilder = typeof CHATBOT_BUILDER_DEFAULTS;

export const CHATBOT_RESPONSES_DEFAULTS = {
  eyebrow: "Buttons + AI answers",
  title: "Combine interactive messages with AI responses",
  text: "Guide customers with WhatsApp reply options and structured workflows. When they ask a question in their own words, AI-generated replies help keep the conversation moving.",
  cardTitle: "Interactive messages",
  cardText: "Quick-reply buttons and list menus for predictable steps.",
};
export type ChatbotResponses = typeof CHATBOT_RESPONSES_DEFAULTS;

export const CHATBOT_TRIGGERS_DEFAULTS = {
  eyebrow: "Triggers",
  title: "Choose what starts a chatbot conversation",
  text: "Start automated conversations through different entry points and guide customers towards the right interaction.",
  items: [
    { title: "Keyword-based triggers", text: "Start chatbot journeys when customers send specific keywords." },
    { title: "Incoming message triggers", text: "Send default automated responses when a customer starts a conversation." },
    { title: "Campaign-based triggers", text: "Continue campaign replies automatically with the right chatbot journey." },
  ],
  flowOne: "Trigger",
  flowTwo: "Chatbot workflow",
  flowThree: "Agent handover",
  image: "/assets/img/dashboard/chatbot-triggers.webp",
  imageAlt: "AI GreenTick bot builder trigger list: customer message, new lead and webhook event",
  handoverLead: "Agent handover when needed.",
  handoverText: "When customers ask for a human or a question needs personal attention, AI GreenTick hands the conversation to your team in the",
  handoverLinkText: "Shared Team Inbox",
  handoverLinkHref: "/product/inbox",
};
export type ChatbotTriggers = typeof CHATBOT_TRIGGERS_DEFAULTS;

export const CHATBOT_USECASES_DEFAULTS = {
  eyebrow: "Use cases",
  title: "WhatsApp chatbot use cases",
  text: "Build automated WhatsApp journeys around the way your business attracts, engages and supports customers.",
  items: [
    { title: "Lead generation & qualification", text: "Capture prospect details, understand their requirements and route enquiries to your sales team.", image: "/assets/img/products/cb-lead.webp", alt: "Sales executive following up on new leads at his desk", chip: "Lead qualified · sent to sales", steps: [{ text: "Ask about needs" }, { text: "Capture contact details" }, { text: "Connect with sales" }] },
    { title: "Product discovery & sales", text: "Showcase product categories, share product information and guide customers towards a purchase.", image: "/assets/img/products/cb-product.webp", alt: "Young man browsing products on his phone at home", chip: "Showed 3 matching sneakers", steps: [{ text: "Choose a category" }, { text: "Show product details" }, { text: "Offer buying assistance" }] },
    { title: "Customer support & FAQs", text: "Automate recurring enquiries and connect customers with an agent when they need more help.", image: "/assets/img/products/cb-support.webp", alt: "Support agent with a headset helping a customer", chip: "Answered instantly · 24/7", steps: [{ text: "Ask a question" }, { text: "Provide an answer" }, { text: "Offer agent support" }] },
    { title: "Appointments, education & services", text: "Collect preferences and organise enquiries for appointments, admissions and service requests.", image: "/assets/img/products/cb-appoint.webp", alt: "Clinic assistant confirming a patient's appointment", chip: "Booked · Mon 10 AM", steps: [{ text: "Choose a service" }, { text: "Collect preferences" }, { text: "Send the enquiry" }] },
  ],
};
export type ChatbotUseCases = typeof CHATBOT_USECASES_DEFAULTS;

export const CHATBOT_ECOSYSTEM_DEFAULTS = {
  title: "Connect your chatbot to AI GreenTick",
  text: "AI GreenTick brings customer acquisition, automated interactions and human conversations together through one connected WhatsApp platform.",
  items: [
    { title: "WhatsApp Business API", text: "Connect your business number and establish your WhatsApp communication infrastructure.", href: "/product/whatsapp-api" },
    { title: "Campaigns & Broadcasts", text: "Launch marketing campaigns and engage customers through WhatsApp.", href: "/product/campaigns" },
    { title: "Shared Team Inbox", text: "Manage conversations that require human assistance.", href: "/product/inbox" },
    { title: "Contacts & CRM", text: "Organise customer records, tags and attributes.", href: "/#feature" },
    { title: "Integrations", text: "Connect supported external business applications.", href: "/#integrations" },
  ],
};
export type ChatbotEcosystem = typeof CHATBOT_ECOSYSTEM_DEFAULTS;

export const CHATBOT_FAQ_DEFAULTS: ProductFaqData = {
  items: [
    { q: "Can I build a WhatsApp chatbot without coding?", a: "Yes. AI GreenTick provides a drag-and-drop visual Flow Builder and predefined blocks to create automated chatbot workflows without manually coding each interaction." },
    { q: "Does AI GreenTick support AI-generated chatbot responses?", a: "Yes. AI GreenTick combines AI-generated responses with structured chatbot automation to support more flexible customer conversations." },
    { q: "Can I create different conversation paths?", a: "Yes. You can configure different conversation paths based on customer responses and defined conditions." },
    { q: "Which WhatsApp message formats does the chatbot support?", a: "The chatbot supports text, images, videos, documents, interactive buttons, list menus and user-input questions." },
    { q: "How can I trigger a WhatsApp chatbot?", a: "You can initiate automated journeys through keyword-based triggers, default replies to incoming messages and campaign-based triggers." },
    { q: "Can the chatbot hand a conversation over to a human agent?", a: "Yes. When a customer requests human assistance or an enquiry requires personal attention, the chatbot can hand over the conversation to your team." },
  ],
};

export const CHATBOT_CTA_DEFAULTS: ProductCtaData = {
  eyebrow: "",
  title: "Build your WhatsApp chatbot",
  paragraphs: [{ text: "Automate enquiries, respond to customer questions and give your team more control over customer communication." }],
  primaryLabel: "Start Free Trial",
  primaryHref: SIGNUP_HREF,
  secondaryLabel: "Book a Demo",
  secondaryHref: "/book-a-demo",
  note: "",
};

export const chatbotHero = def("chatbot.hero", PAGE, "Top banner", CHATBOT_HERO_DEFAULTS, PRODUCT_HERO_FIELDS);
export const chatbotWorkspace = def("chatbot.workspace", PAGE, "Build, automate and hand over", CHATBOT_WORKSPACE_DEFAULTS, [
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  {
    name: "items",
    type: "list",
    label: "Cards",
    max: 4,
    fields: [...CARD_FIELDS, { name: "image", type: "image", label: "Picture" }, { name: "alt", type: "text", label: "Picture description (for screen readers)", max: 200 }],
  },
]);
export const chatbotBuilder = def("chatbot.builder", PAGE, "Visual Flow Builder", CHATBOT_BUILDER_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "items", type: "list", label: "Feature cards", max: 4, fields: CARD_FIELDS },
]);
export const chatbotResponses = def("chatbot.responses", PAGE, "Buttons and AI answers", CHATBOT_RESPONSES_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "cardTitle", type: "text", label: "Small card: heading", min: 1, max: 100 },
  { name: "cardText", type: "textarea", label: "Small card: text", min: 1, max: 300 },
]);
export const chatbotTriggers = def("chatbot.triggers", PAGE, "What starts a chatbot chat", CHATBOT_TRIGGERS_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "items", type: "list", label: "Trigger cards", max: 3, fields: CARD_FIELDS },
  { name: "flowOne", type: "text", label: "Flow strip: first step", min: 1, max: 40 },
  { name: "flowTwo", type: "text", label: "Flow strip: second step", min: 1, max: 40 },
  { name: "flowThree", type: "text", label: "Flow strip: third step", min: 1, max: 40 },
  { name: "image", type: "image", label: "Screen picture" },
  { name: "imageAlt", type: "text", label: "Screen picture description (for screen readers)", max: 200 },
  { name: "handoverLead", type: "text", label: "Green bar: bold text", min: 1, max: 100 },
  { name: "handoverText", type: "textarea", label: "Green bar: text before the link", min: 1, max: 300 },
  { name: "handoverLinkText", type: "text", label: "Green bar: link text", min: 1, max: 60 },
  { name: "handoverLinkHref", type: "link", label: "Green bar: link" },
]);
export const chatbotUseCases = def("chatbot.use-cases", PAGE, "Use cases", CHATBOT_USECASES_DEFAULTS, [
  ...HEAD_FIELDS,
  {
    name: "items",
    type: "list",
    label: "Use case cards",
    max: 4,
    fields: [
      ...CARD_FIELDS,
      { name: "image", type: "image", label: "Photo" },
      { name: "alt", type: "text", label: "Photo description (for screen readers)", max: 200 },
      { name: "chip", type: "text", label: "Small note on the photo", min: 1, max: 80 },
      { name: "steps", type: "list", label: "Example steps", max: 3, fields: [{ name: "text", type: "text", label: "Step", min: 1, max: 80 }] },
    ],
  },
]);
export const chatbotEcosystem = def("chatbot.ecosystem", PAGE, "Connected tools", CHATBOT_ECOSYSTEM_DEFAULTS, [
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 400 },
  { name: "items", type: "list", label: "Cards", max: 5, fields: [...CARD_FIELDS, { name: "href", type: "link", label: "Card link" }] },
]);
export const chatbotFaq = def("chatbot.faq", PAGE, "Questions and answers", CHATBOT_FAQ_DEFAULTS, PRODUCT_FAQ_FIELDS);
export const chatbotCta = def("chatbot.cta", PAGE, "Closing banner", CHATBOT_CTA_DEFAULTS, PRODUCT_CTA_FIELDS);
