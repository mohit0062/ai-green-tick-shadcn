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

const PAGE = "WhatsApp API";

export const WAPI_HERO_DEFAULTS: ProductHeroData = {
  title: "WhatsApp Business API to connect, communicate & grow",
  highlight: "WhatsApp Business API",
  description: "Your customers are already on WhatsApp. Now give your business the infrastructure to connect with them at scale.",
  note: "Set up independently or let our team guide you, including migration from another provider. No separate setup fee.",
  intro: [],
  bubble: "Your WhatsApp Business API is live. Start messaging customers!",
  statValue: "",
  statLabel: "",
  photo: "/assets/img/products/hero-whatsapp-api.webp",
  photoAlt: "Business owner checking WhatsApp in his office",
  image: "/assets/img/dashboard/greentick-waba-hero.webp",
  imageAlt: "AI GreenTick WABA Manager with connected WhatsApp Business Accounts",
  primary: "Get Started",
  secondary: "Speak to Our Team",
  secondaryHref: "/contact",
};

export const WAPI_OPPORTUNITY_DEFAULTS = {
  eyebrow: "Your business. On WhatsApp.",
  title: "Your customers use WhatsApp every day. Make it part of your business strategy.",
  text: "WhatsApp has become more than a place for personal conversations. Customers use it to discover businesses, ask questions, enquire about products, receive updates and stay connected with brands.",
  photo: "/assets/img/products/sec-opportunity.webp",
  photoAlt: "Commuter on a Mumbai local train smiling at messages on her phone",
  pops: [
    { title: "Discover", body: "Aarna Fashion shared a catalogue" },
    { title: "Enquire", body: "“Is this kurta available in M?”" },
    { title: "Get updates", body: "Your order ships tomorrow 📦" },
  ],
  opportunityLabel: "The opportunity",
  opportunityText: "For businesses, this creates an opportunity to bring customer communication onto a channel people already know and use.",
  opportunityMore: "But as your business grows, relying entirely on individual conversations and manual messaging can become limiting.",
  platformLabel: "The platform",
  platformText:
    "The WhatsApp Business Platform gives businesses official messaging infrastructure that connects with business software, supports communication at scale and enables more structured customer interactions.",
  platformHighlight: "With AI GreenTick, you have a platform to get started and build on that foundation.",
};
export type WapiOpportunity = typeof WAPI_OPPORTUNITY_DEFAULTS;

export const WAPI_BENEFITS_DEFAULTS = {
  eyebrow: "Beyond everyday WhatsApp messaging",
  title: "Give your business more room to communicate and grow",
  text: "The regular WhatsApp Business App is built for everyday customer conversations. As your customer base grows, you need more flexibility, integrations and structured messaging.",
  pill: "That's where the WhatsApp Business API comes in.",
  items: [
    { title: "Communicate at scale", text: "Go beyond individual manual messages. Reach customers through official business messaging infrastructure and connected software." },
    { title: "Build connected customer experiences", text: "Bring WhatsApp into your existing business processes and create more organised ways to communicate with customers." },
    { title: "Support business messaging workflows", text: "Use approved message templates for notifications, updates and promotional communication." },
    { title: "Connect with business tools", text: "Integrate WhatsApp with compatible platforms and software to bring customer communication closer to your operations." },
    { title: "Create opportunities for growth", text: "Make WhatsApp part of your wider marketing, sales and customer support strategy." },
  ],
};
export type WapiBenefits = typeof WAPI_BENEFITS_DEFAULTS;

export const WAPI_COMPARISON_DEFAULTS = {
  eyebrow: "CHOOSE THE RIGHT SOLUTION FOR YOUR BUSINESS",
  title: "WhatsApp Business App or WhatsApp Business API? Know the Difference.",
  text: "Both help businesses communicate with customers, but they serve different requirements.",
  appHeading: "WhatsApp Business App",
  apiHeading: "WhatsApp Business API",
  rows: [
    { app: "Primarily designed for small-scale, manual customer communication", api: "Designed for businesses needing scalable messaging" },
    { app: "Conversations managed through the application", api: "Messaging managed through connected business software" },
    { app: "Basic business communication tools", api: "Supports advanced workflows through connected platforms" },
    { app: "Limited integration possibilities", api: "Can integrate with compatible CRM and business applications" },
    { app: "More limited team collaboration", api: "Can support multiple team members through connected software" },
    { app: "Primarily suited to individual customer interactions", api: "Designed for structured business messaging at scale" },
  ],
  calloutTitle: "Ready to Move Beyond Manual Business Messaging?",
  calloutText: "Get started with WhatsApp Business API through AI GreenTick and build a more connected approach to customer communication.",
  calloutButton: "Get Started with AI GreenTick",
  calloutHref: "/contact",
};
export type WapiComparison = typeof WAPI_COMPARISON_DEFAULTS;

export const WAPI_SETUP_DEFAULTS = {
  eyebrow: "WhatsApp Business API, without the setup headache",
  title: "Getting started should be the easiest part of your WhatsApp journey.",
  text: "Choosing a WhatsApp Business API provider shouldn't mean spending days figuring out account setup, number verification and migration. Get started independently or with help from a team that understands the process.",
  items: [
    { title: "Set up independently", text: "Want to take control of your onboarding? Create your AI GreenTick account and follow the setup process to connect your WhatsApp Business account." },
    { title: "Get guided setup assistance", text: "Prefer someone to walk you through the process? Our team can assist with account creation, number verification and onboarding." },
    { title: "Switch from another provider", text: "Already on another WhatsApp Business API platform? Our team can help migrate your existing number, subject to WhatsApp migration requirements." },
    { title: "No separate setup fees", text: "Get assistance with the setup and migration process without paying an additional service fee specifically for this support." },
  ],
};
export type WapiSetup = typeof WAPI_SETUP_DEFAULTS;

export const WAPI_TOOLS_DEFAULTS = {
  eyebrow: "The AI GreenTick messaging ecosystem",
  title: "Your WhatsApp API is just the beginning",
  text: "Connecting to WhatsApp is the foundation. What you build on top of it transforms how your business talks to customers.",
  pill: "AI GreenTick tools that work alongside your WhatsApp Business API.",
  items: [
    { title: "Campaigns & broadcasts", text: "Plan promotions, announce new products and share business updates with your audience.", href: "/product/campaigns", image: "/assets/img/dashboard/campaign-overview.webp" },
    { title: "Shared team inbox", text: "Bring customer conversations into one workspace your whole team can manage.", href: "/product/inbox", image: "/assets/img/dashboard/inbox-overview.webp" },
    { title: "Chatbot & flow builder", text: "Automate repetitive conversations and guide customers through defined journeys.", href: "/product/chatbot", image: "/assets/img/dashboard/chatbot-triggers.webp" },
    { title: "Contacts & CRM", text: "Organise customer information and manage contacts in a structured way.", href: "", image: "/assets/img/dashboard/inbox-step-4.webp" },
    { title: "Catalogue & commerce", text: "Bring product discovery and orders into your WhatsApp customer journey.", href: "", image: "/assets/img/dashboard/catalogue-orders.webp" },
  ],
};
export type WapiTools = typeof WAPI_TOOLS_DEFAULTS;

export const WAPI_ONBOARDING_DEFAULTS = {
  eyebrow: "Simple onboarding. Flexible setup.",
  title: "Go from sign-up to WhatsApp Business API with confidence.",
  doneLabel: "WhatsApp Business API connected",
  steps: [
    { title: "Create your AI GreenTick account", text: "Sign up and begin your WhatsApp Business API onboarding." },
    { title: "Connect your business", text: "Follow the setup flow to connect your business details and phone number through the WhatsApp Business Platform." },
    { title: "Complete verification", text: "Complete the applicable Meta business and phone number verification." },
    { title: "Get connected", text: "Once approvals are done, access your WhatsApp Business API connection in AI GreenTick." },
  ],
};
export type WapiOnboarding = typeof WAPI_ONBOARDING_DEFAULTS;

export const WAPI_FAQ_DEFAULTS: ProductFaqData = {
  items: [
    { q: "What is WhatsApp Business API?", a: "WhatsApp Business API, part of the WhatsApp Business Platform, allows businesses to connect WhatsApp messaging with software and business tools. It is designed to support business messaging at scale, integrations and structured customer communication." },
    { q: "How do I get WhatsApp Business API for my business?", a: "You can get started through AI GreenTick by creating an account and following the available onboarding process. You can complete the setup independently or request assistance from our team." },
    { q: "Is AI GreenTick a WhatsApp Business API provider?", a: "AI GreenTick provides a platform through which businesses can access and manage WhatsApp Business API functionality." },
    { q: "What is the difference between WhatsApp Business App and WhatsApp Business API?", a: "The WhatsApp Business App is primarily intended for businesses managing everyday conversations manually. WhatsApp Business API is designed to connect business messaging with software, integrations and more scalable communication workflows." },
    { q: "Can I use my existing WhatsApp number with AI GreenTick?", a: "Existing numbers may be eligible for onboarding or migration, depending on their current setup and applicable WhatsApp requirements. Our team can guide you through the available process." },
    { q: "Can I migrate my WhatsApp API number from another provider?", a: "Yes. AI GreenTick offers assistance with migrating existing numbers from other WhatsApp Business API providers, subject to Meta's eligibility and migration requirements." },
    { q: "Can I create my WhatsApp Business API account myself?", a: "Yes. AI GreenTick supports independent onboarding. If you prefer assistance, our team can guide you through account creation, number verification and setup." },
    { q: "Do you charge separately for WhatsApp API setup assistance?", a: "There is no separate charge for the setup assistance provided by our team. Applicable subscription and WhatsApp messaging charges should be considered separately." },
    { q: "Can I send promotional messages using WhatsApp Business API?", a: "Yes. The WhatsApp Business Platform supports approved marketing messages, promotional offers and other business communication, subject to customer opt-in, message template requirements and applicable policies." },
    { q: "Can WhatsApp Business API be integrated with CRM and other business tools?", a: "Yes. WhatsApp Business API can connect with compatible software and integrations. AI GreenTick also offers separate products for managing customer conversations, campaigns, automation and contacts." },
    { q: "Is WhatsApp Business API free?", a: "The overall cost depends on your platform subscription and applicable Meta messaging charges. Please refer to AI GreenTick's pricing page for the latest pricing information." },
  ],
};

export const WAPI_CTA_DEFAULTS: ProductCtaData = {
  eyebrow: "TAKE YOUR BUSINESS COMMUNICATION FURTHER",
  title: "Your Business Is Ready for WhatsApp. Let's Get You Connected.",
  paragraphs: [
    { text: "Whether you're starting with WhatsApp Business API for the first time or considering a switch from another provider, AI GreenTick gives you a flexible way to get started." },
    { text: "Set up independently, get help from our team and build a stronger foundation for business communication." },
  ],
  primaryLabel: "Get Started",
  primaryHref: SIGNUP_HREF,
  secondaryLabel: "Speak to Our Team",
  secondaryHref: "/contact",
  note: "AI GreenTick – A Better Way to Get Your Business on WhatsApp.",
};

export const wapiHero = def("whatsapp-api.hero", PAGE, "Top banner", WAPI_HERO_DEFAULTS, PRODUCT_HERO_FIELDS);
export const wapiOpportunity = def("whatsapp-api.opportunity", PAGE, "Your customers use WhatsApp", WAPI_OPPORTUNITY_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "photo", type: "image", label: "Photo" },
  { name: "photoAlt", type: "text", label: "Photo description (for screen readers)", max: 200 },
  {
    name: "pops",
    type: "list",
    label: "Small pop-up notes on the photo",
    max: 3,
    fields: [
      { name: "title", type: "text", label: "Heading", min: 1, max: 60 },
      { name: "body", type: "text", label: "Text", min: 1, max: 120 },
    ],
  },
  { name: "opportunityLabel", type: "text", label: "First card: small label", min: 1, max: 60 },
  { name: "opportunityText", type: "textarea", label: "First card: first paragraph", min: 1, max: 400 },
  { name: "opportunityMore", type: "textarea", label: "First card: second paragraph", min: 1, max: 400 },
  { name: "platformLabel", type: "text", label: "Green card: small label", min: 1, max: 60 },
  { name: "platformText", type: "textarea", label: "Green card: paragraph", min: 1, max: 500 },
  { name: "platformHighlight", type: "text", label: "Green card: bold line", min: 1, max: 200 },
]);
export const wapiBenefits = def("whatsapp-api.benefits", PAGE, "Room to grow", WAPI_BENEFITS_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "pill", type: "text", label: "Highlighted line under the paragraph", min: 1, max: 200 },
  { name: "items", type: "list", label: "Benefit cards", max: 5, fields: CARD_FIELDS },
]);
export const wapiComparison = def("whatsapp-api.comparison", PAGE, "App or API table", WAPI_COMPARISON_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "appHeading", type: "text", label: "Left column heading", min: 1, max: 80 },
  { name: "apiHeading", type: "text", label: "Right column heading", min: 1, max: 80 },
  {
    name: "rows",
    type: "list",
    label: "Table rows",
    max: 12,
    fields: [
      { name: "app", type: "text", label: "Left column text", min: 1, max: 200 },
      { name: "api", type: "text", label: "Right column text", min: 1, max: 200 },
    ],
  },
  { name: "calloutTitle", type: "text", label: "Box under the table: title", min: 1, max: 160 },
  { name: "calloutText", type: "textarea", label: "Box under the table: text", min: 1, max: 400 },
  { name: "calloutButton", type: "text", label: "Box under the table: button text", min: 1, max: 60 },
  { name: "calloutHref", type: "link", label: "Box under the table: button link" },
]);
export const wapiSetup = def("whatsapp-api.setup", PAGE, "Getting started", WAPI_SETUP_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "items", type: "list", label: "Cards", max: 4, fields: CARD_FIELDS },
]);
export const wapiTools = def("whatsapp-api.tools", PAGE, "Other AI GreenTick tools", WAPI_TOOLS_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "pill", type: "text", label: "Highlighted line under the paragraph", min: 1, max: 200 },
  {
    name: "items",
    type: "list",
    label: "Tool cards",
    max: 5,
    fields: [
      ...CARD_FIELDS,
      { name: "href", type: "link", label: "Card link (leave empty for no link)" },
      { name: "image", type: "image", label: "Screen picture" },
    ],
  },
]);
export const wapiOnboarding = def("whatsapp-api.onboarding", PAGE, "Sign-up steps", WAPI_ONBOARDING_DEFAULTS, [
  { name: "eyebrow", type: "text", label: "Small label above the title", max: 120 },
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "doneLabel", type: "text", label: "Text shown when all steps are done", min: 1, max: 100 },
  { name: "steps", type: "list", label: "Steps", max: 4, fields: CARD_FIELDS },
]);
export const wapiFaq = def("whatsapp-api.faq", PAGE, "Questions and answers", WAPI_FAQ_DEFAULTS, PRODUCT_FAQ_FIELDS);
export const wapiCta = def("whatsapp-api.cta", PAGE, "Closing banner", WAPI_CTA_DEFAULTS, PRODUCT_CTA_FIELDS);
