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

const PAGE = "Campaigns";

export const CAMPAIGNS_HERO_DEFAULTS: ProductHeroData = {
  title: "WhatsApp marketing for campaigns & broadcasts",
  highlight: "campaigns & broadcasts",
  description:
    "Your next customer could be someone who has already bought from you. Your next sale could come from someone who is waiting to hear about your latest offer.",
  note: "",
  intro: [
    { text: "Stop treating your customer database as a static contact list. Turn it into an active marketing channel." },
    { text: "AI GreenTick helps businesses create and manage WhatsApp marketing campaigns to promote products, announce offers and stay connected with their customer audience. Whether you're planning a product launch, a festive promotion or your next big sale, put your business communication to work." },
  ],
  bubble: "Festive sale is live! Flat 30% off on your favourites.",
  statValue: "",
  statLabel: "",
  photo: "/assets/img/products/hero-campaigns.webp",
  photoAlt: "Boutique owner handing a festive shopping bag to a customer",
  image: "/assets/img/dashboard/greentick-01-hero.webp",
  imageAlt: "AI GreenTick Campaigns Overview with sent, delivered, read and replied stats",
  primary: "",
  secondary: "Book a Demo",
  secondaryHref: "/book-a-demo",
};

export const CAMPAIGNS_AUDIENCE_DEFAULTS = {
  eyebrow: "MAKE MORE OF THE AUDIENCE YOU ALREADY HAVE",
  title: "Every customer interaction represents a marketing opportunity.",
  moments: [
    { text: "Someone visited your store." },
    { text: "Someone enquired about your services." },
    { text: "Someone purchased from your website." },
    { text: "Someone showed interest but hasn't returned." },
  ],
  cardTitle: "Turn Existing Audiences Into Repeat Growth",
  cardBadge: "WhatsApp Direct",
  paragraphs: [
    { text: "Yet businesses often spend most of their marketing budgets acquiring new customers while overlooking the audience they've already built." },
    { text: "The problem isn't always finding more people. Sometimes it's communicating better with the people who already know your brand." },
    { text: "WhatsApp marketing gives businesses a direct channel to reconnect with opted-in customers, introduce new products, communicate relevant offers and create opportunities for repeat business." },
  ],
  highlight: "Don't let your customer relationships end after the first interaction. Keep your brand part of their next buying decision.",
};
export type CampaignsAudience = typeof CAMPAIGNS_AUDIENCE_DEFAULTS;

export const CAMPAIGNS_OBJECTIVES_DEFAULTS = {
  eyebrow: "ONE PLATFORM. MULTIPLE MARKETING OBJECTIVES.",
  title: "Your marketing calendar is full of opportunities. Make WhatsApp part of the plan.",
  items: [
    { title: "Turn special occasions into sales opportunities.", text: "From Diwali and Christmas to Black Friday, Valentine's Day and seasonal sales, announce your promotions and share special offers with customers who want to hear from your business.", image: "/assets/img/products/cmp-festive.webp", alt: "Gift-shop owner setting up a Diwali display with diyas and marigolds", chip: "Diwali offer sent" },
    { title: "Give your latest products the attention they deserve.", text: "Introducing a new collection, launching a service or adding something exciting to your catalogue? Put your announcement directly in front of your opted-in audience.", image: "/assets/img/products/cmp-launch.webp", alt: "Jewellery designer photographing her new collection for launch", chip: "New collection announced" },
    { title: "Give customers a reason to choose your brand again.", text: "Share special promotions, limited-period offers and exclusive deals to encourage customers to explore your products and services.", image: "/assets/img/products/cmp-offer.webp", alt: "Two friends leaving a clothing store with shopping bags", chip: "Weekend offer redeemed" },
    { title: "Reconnect with customers who already know your business.", text: "Bring your brand back into the conversation with relevant updates, new launches and offers that give previous customers a reason to return.", image: "/assets/img/products/cmp-reconnect.webp", alt: "Bakery owner greeting a regular customer at the counter", chip: "Welcome back message sent" },
    { title: "Keep your audience informed about what matters.", text: "Share important business updates, event announcements, new services and other relevant information through WhatsApp.", image: "/assets/img/products/cmp-announce.webp", alt: "Yoga studio owner setting up for a weekend workshop", chip: "Workshop update sent" },
  ],
};
export type CampaignsObjectives = typeof CAMPAIGNS_OBJECTIVES_DEFAULTS;

export const CAMPAIGNS_WORKSPACE_DEFAULTS = {
  eyebrow: "Your WhatsApp campaign workspace",
  title: "Manage WhatsApp campaigns in one workspace",
  text: "Move beyond sending individual messages. Use AI GreenTick's Campaigns & Broadcasts module to organise your business messaging and manage your WhatsApp marketing activities.",
  items: [
    { title: "Create campaigns", text: "Prepare WhatsApp marketing campaigns for your promotions, product launches, business announcements and customer communication.", image: "/assets/img/dashboard/campaign-create.webp", alt: "Create New Campaign screen with a live WhatsApp preview in AI GreenTick" },
    { title: "Broadcast messages", text: "Reach multiple intended recipients through WhatsApp Business Platform messaging rather than handling every communication individually.", image: "/assets/img/dashboard/campaign-overview.webp", alt: "Campaigns Overview with sent, delivered, read and replied stats in AI GreenTick" },
    { title: "Use approved templates", text: "Use approved WhatsApp message templates for business-initiated messaging and keep your communication aligned with WhatsApp's requirements.", image: "/assets/img/dashboard/campaign-templates.webp", alt: "Your Templates list with approved WhatsApp message templates in AI GreenTick" },
    { title: "Start conversations", text: "Use your WhatsApp campaigns as a starting point for customer enquiries, product discovery and ongoing conversations.", image: "/assets/img/dashboard/campaign-conversation.webp", alt: "Inbox conversation thread in AI GreenTick" },
  ],
};
export type CampaignsWorkspace = typeof CAMPAIGNS_WORKSPACE_DEFAULTS;

export const CAMPAIGNS_RELEVANCE_DEFAULTS = {
  eyebrow: "RELEVANCE OVER REPETITION",
  title: "Imagine sending the same generic promotion to every customer in your database.",
  text: "A new customer sees an offer meant for a repeat buyer. Someone interested in one product receives a promotion for something entirely different. Your message reaches people, but does it reach the right people with the right reason to engage?",
  text2: "Effective WhatsApp marketing starts with understanding your audience and the purpose of your communication.",
  cardTitle: "Campaign examples",
  cardBadge: "Targeted Messaging",
  examples: [
    { title: "Fashion & Retail", text: "A fashion retailer announcing a new collection to customers interested in its latest styles." },
    { title: "E-commerce", text: "An online store sharing a festive promotion with its opted-in customer audience." },
    { title: "Education", text: "An education business announcing admissions for an upcoming programme." },
    { title: "Restaurants", text: "A restaurant introducing a seasonal menu to its regular customers." },
  ],
  calloutOne: "The message is different. The business objective is different. The customer context is different.",
  calloutTwo: "Build campaigns around what your customers may actually want to hear.",
};
export type CampaignsRelevance = typeof CAMPAIGNS_RELEVANCE_DEFAULTS;

export const CAMPAIGNS_JOURNEY_DEFAULTS = {
  eyebrow: "MARKETING THAT STARTS CONVERSATIONS",
  title: "From campaign to customer conversation",
  text: "Sending a campaign is one step. What happens after a customer receives it is where new business opportunities can emerge.",
  steps: [
    { title: "Attract Attention", text: "Introduce your brand, showcase your products and put relevant offers in front of your audience." },
    { title: "Create Interest", text: "Give customers a reason to explore your website, discover a product or learn more about your services." },
    { title: "Generate Enquiries", text: "Make it easier for interested customers to ask questions and connect with your business." },
    { title: "Move Towards Purchase", text: "Continue the conversation, address customer questions and help them make informed buying decisions." },
    { title: "Build Repeat Business", text: "Stay connected after the purchase and create new opportunities for customers to return." },
  ],
  toolsTitle: "Tools for the conversations that follow",
  toolsBadge: "Connected Ecosystem",
  tools: [
    { title: "Shared Inbox", text: "Bring customer conversations into one workspace.", href: "/product/inbox" },
    { title: "Chatbot & Flow Builder", text: "Create automated customer conversation journeys.", href: "/product/chatbot" },
    { title: "Contacts & CRM", text: "Organise your customer information.", href: "" },
  ],
};
export type CampaignsJourney = typeof CAMPAIGNS_JOURNEY_DEFAULTS;

export const CAMPAIGNS_FAQ_DEFAULTS: ProductFaqData = {
  items: [
    { q: "What is WhatsApp marketing software?", a: "WhatsApp marketing software is a platform that helps businesses manage marketing communication through WhatsApp. Depending on its capabilities, it can support campaign creation, broadcast messaging, audience management, message templates and campaign reporting." },
    { q: "What is WhatsApp broadcast messaging?", a: "WhatsApp broadcast messaging allows businesses to distribute business messages to multiple recipients through WhatsApp. Businesses using the official WhatsApp Business Platform can manage business-initiated messaging through connected software and approved templates." },
    { q: "How are WhatsApp marketing and broadcasting related?", a: "WhatsApp marketing is the broader strategy of using WhatsApp to promote products, communicate offers, engage customers and support business growth. Broadcasting is one method of distributing a message to multiple intended recipients." },
    { q: "How do I send WhatsApp marketing messages?", a: "Businesses can use the official WhatsApp Business Platform through a connected marketing solution such as AI GreenTick. Business-initiated messaging must follow applicable opt-in requirements, message template rules and WhatsApp policies." },
    { q: "Can I send offers and promotions on WhatsApp?", a: "Yes. Businesses can send approved WhatsApp marketing messages about promotions, offers, launches and other marketing activities to customers who have opted in to receive them." },
    { q: "Is WhatsApp marketing suitable for small businesses?", a: "Yes. WhatsApp marketing can be useful for small businesses, retailers, online stores, restaurants, education businesses and service providers that want to communicate with their customer audience." },
    { q: "Which WhatsApp platform supports business messaging at scale?", a: "For business messaging at scale, the official WhatsApp Business Platform provides the infrastructure for connecting business communication with software. AI GreenTick provides a platform through which businesses can manage their WhatsApp campaigns." },
    { q: "Can WhatsApp campaigns help increase sales?", a: "WhatsApp campaigns can help businesses promote products, communicate offers, generate enquiries and reconnect with previous customers. Sales outcomes depend on factors such as audience quality, message relevance, offer, pricing and the customer experience." },
    { q: "Do customers need to opt in to receive marketing messages?", a: "Yes. Businesses must obtain appropriate opt-in before sending business-initiated marketing messages and follow WhatsApp's applicable messaging policies." },
    { q: "How much does WhatsApp marketing cost?", a: "The overall cost can include your platform subscription and applicable WhatsApp messaging charges. Visit the AI GreenTick pricing page for current plan information." },
  ],
};

export const CAMPAIGNS_CTA_DEFAULTS: ProductCtaData = {
  eyebrow: "MAKE YOUR NEXT CAMPAIGN COUNT",
  title: "A new product. A special offer. Your next big launch.",
  paragraphs: [
    { text: "Whatever you're planning, bring your marketing communication to WhatsApp with AI GreenTick." },
    { text: "Create campaigns, reach your customer audience and build more opportunities for your business." },
  ],
  primaryLabel: "Start Free Trial",
  primaryHref: SIGNUP_HREF,
  secondaryLabel: "Book a Demo",
  secondaryHref: "/book-a-demo",
  note: "AI GreenTick – Make Every Campaign Count.",
};

const PHOTO_CARD = [
  ...CARD_FIELDS,
  { name: "image", type: "image", label: "Picture" } as const,
  { name: "alt", type: "text", label: "Picture description (for screen readers)", max: 200 } as const,
];

export const campaignsHero = def("campaigns.hero", PAGE, "Top banner", CAMPAIGNS_HERO_DEFAULTS, PRODUCT_HERO_FIELDS);
export const campaignsAudience = def("campaigns.audience", PAGE, "Your existing audience", CAMPAIGNS_AUDIENCE_DEFAULTS, [
  { name: "eyebrow", type: "text", label: "Small label above the title", max: 120 },
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "moments", type: "list", label: "Short lines with icons", max: 4, fields: [{ name: "text", type: "text", label: "Line", min: 1, max: 120 }] },
  { name: "cardTitle", type: "text", label: "Card: heading", min: 1, max: 120 },
  { name: "cardBadge", type: "text", label: "Card: small tag", min: 1, max: 60 },
  { name: "paragraphs", type: "list", label: "Card: paragraphs", max: 5, fields: [{ name: "text", type: "textarea", label: "Paragraph", min: 1, max: 500 }] },
  { name: "highlight", type: "textarea", label: "Card: highlighted line", min: 1, max: 300 },
]);
export const campaignsObjectives = def("campaigns.objectives", PAGE, "Marketing goals", CAMPAIGNS_OBJECTIVES_DEFAULTS, [
  { name: "eyebrow", type: "text", label: "Small label above the title", max: 120 },
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  {
    name: "items",
    type: "list",
    label: "Cards",
    max: 5,
    fields: [...PHOTO_CARD, { name: "chip", type: "text", label: "Small note on the photo", min: 1, max: 80 }],
  },
]);
export const campaignsWorkspace = def("campaigns.workspace", PAGE, "Campaign workspace", CAMPAIGNS_WORKSPACE_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "items", type: "list", label: "Cards with screen pictures", max: 4, fields: PHOTO_CARD },
]);
export const campaignsRelevance = def("campaigns.relevance", PAGE, "Right message, right people", CAMPAIGNS_RELEVANCE_DEFAULTS, [
  { name: "eyebrow", type: "text", label: "Small label above the title", max: 120 },
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "text", type: "textarea", label: "First paragraph", min: 1, max: 600 },
  { name: "text2", type: "textarea", label: "Second paragraph", min: 1, max: 400 },
  { name: "cardTitle", type: "text", label: "Examples card: heading", min: 1, max: 100 },
  { name: "cardBadge", type: "text", label: "Examples card: small tag", min: 1, max: 60 },
  { name: "examples", type: "list", label: "Examples", max: 4, fields: CARD_FIELDS },
  { name: "calloutOne", type: "text", label: "Bottom box: first line", min: 1, max: 300 },
  { name: "calloutTwo", type: "text", label: "Bottom box: second line", min: 1, max: 300 },
]);
export const campaignsJourney = def("campaigns.journey", PAGE, "From campaign to conversation", CAMPAIGNS_JOURNEY_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "steps", type: "list", label: "Numbered steps", max: 5, fields: CARD_FIELDS },
  { name: "toolsTitle", type: "text", label: "Tools box: heading", min: 1, max: 120 },
  { name: "toolsBadge", type: "text", label: "Tools box: small tag", min: 1, max: 60 },
  { name: "tools", type: "list", label: "Tool cards", max: 3, fields: [...CARD_FIELDS, { name: "href", type: "link", label: "Card link (leave empty for no link)" }] },
]);
export const campaignsFaq = def("campaigns.faq", PAGE, "Questions and answers", CAMPAIGNS_FAQ_DEFAULTS, PRODUCT_FAQ_FIELDS);
export const campaignsCta = def("campaigns.cta", PAGE, "Closing banner", CAMPAIGNS_CTA_DEFAULTS, PRODUCT_CTA_FIELDS);
