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

const PAGE = "Inbox";

export const INBOX_HERO_DEFAULTS: ProductHeroData = {
  title: "Every customer conversation. One workspace.",
  highlight: "One workspace.",
  description:
    "AI GreenTick's WhatsApp Shared Inbox brings customer conversations into one central workspace, giving your sales and support teams the visibility they need to take ownership and keep conversations moving.",
  note: "",
  intro: [
    { text: "Your customers message your business. Your team needs to be ready to respond. No more depending on one person's phone. No more losing track of who is handling what. Just a more organised way to manage customer communication." },
  ],
  bubble: "Hi! I need help with my order. Can someone assist?",
  statValue: "Priya M.",
  statLabel: "Assigned agent",
  photo: "/assets/img/products/hero-inbox.webp",
  photoAlt: "Two support teammates handling customer chats together",
  image: "/assets/img/dashboard/greentick-04-hero.webp",
  imageAlt: "AI GreenTick shared team inbox with assigned customer conversations",
  primary: "",
  secondary: "Book a Demo",
  secondaryHref: "/book-a-demo",
};

export const INBOX_PROBLEM_DEFAULTS = {
  eyebrow: "The problem",
  title: "Your business has one WhatsApp number. But how many people are managing it?",
  text: "As customer enquiries grow, managing conversations through a single phone or disconnected team accounts becomes increasingly difficult.",
  more: "A customer sends a message. Someone replies. Another team member follows up. A sales opportunity gets buried under support enquiries. And somewhere in the process, an important conversation gets missed.",
  quote: "The problem isn't the number of messages. It's the lack of a system to manage them.",
  photo: "/assets/img/products/sec-problem.webp",
  photoAlt: "Shop owner on one phone, pulled between a staff member and a waiting customer",
  pops: [
    { title: "12 unread chats", body: "No one has replied yet" },
    { title: "Who is handling this?", body: "Karan’s order enquiry has no owner" },
    { title: "Duplicate reply sent", body: "Two people answered the same customer" },
    { title: "Enquiry missed", body: "Customer waited and bought elsewhere" },
  ],
  items: [
    { title: "Conversations without ownership", text: "Your team sees incoming messages, but it isn't always clear who should take responsibility." },
    { title: "Enquiries slipping through the cracks", text: "Important messages get buried when several people handle conversations without a common workspace." },
    { title: "No continuity between team members", text: "When one employee is unavailable, another may not have the context needed to continue." },
    { title: "A fragmented customer experience", text: "Customers repeat information, wait for updates or get disconnected replies from different people." },
    { title: "Limited operational visibility", text: "Managers cannot easily see how enquiries are being handled across the team." },
  ],
  bar: "Your WhatsApp communication needs to work like a team operation, not an individual inbox.",
};
export type InboxProblem = typeof INBOX_PROBLEM_DEFAULTS;

export const INBOX_VALUE_DEFAULTS = {
  eyebrow: "The solution",
  title: "Turn WhatsApp conversations into a well-managed team workflow.",
  text: "AI GreenTick gives your business a shared space to receive, organise and manage customer conversations, with every team member working from the same environment.",
  image: "/assets/img/dashboard/inbox-overview.webp",
  imageAlt: "AI GreenTick shared inbox with queues, assigned chats and an open conversation",
  items: [
    { title: "One shared inbox for every team member", text: "Bring conversations into one workspace instead of spreading them across individual phones." },
    { title: "Clear ownership. Better follow-through.", text: "Assign every enquiry so everyone knows who is handling it and what needs attention next." },
    { title: "Customer context stays with the chat", text: "History and customer details stay with the conversation, so anyone can pick it up." },
    { title: "Connected sales and support", text: "Sales handles prospects, support handles service, managers see everything." },
  ],
  greenTitle: "One number. Your whole team.",
  greenText: "Every agent works from the same WhatsApp Business number.",
};
export type InboxValue = typeof INBOX_VALUE_DEFAULTS;

export const INBOX_WORKSPACE_DEFAULTS = {
  title: "Everything Your Team Needs to Stay on Top of Customer Conversations.",
  text: "A shared inbox should do more than display messages. It should help your team decide what to handle, who should handle it and how to move the conversation forward.",
  items: [
    { title: "Shared WhatsApp Inbox", text: "See customer conversations in one central workspace. Give your team a common place to access and manage incoming WhatsApp enquiries." },
    { title: "Agent Assignment", text: "Put conversations in the hands of the right people. Assign enquiries to individual team members and establish clear ownership across your sales and support operations. Assignment options depend on your configuration." },
    { title: "Team-Based Access", text: "Bring multiple team members into the same customer communication environment. Manage access through the relevant team and agent structure." },
    { title: "Customer Information & Contact Organisation", text: "Keep customer details connected to your communication workflow. Available contact organisation tools can help your team find relevant customer information." },
    { title: "Conversation Management", text: "Keep track of customer interactions and manage conversations as they progress. Give your team a more structured way to handle ongoing enquiries and customer requests." },
    { title: "Connected Chatbot Workflows", text: "Bring automation into your customer communication journey. Connect your inbox experience with AI GreenTick's Chatbot & Flow Builder to support automated interactions alongside team-managed conversations." },
  ],
};
export type InboxWorkspace = typeof INBOX_WORKSPACE_DEFAULTS;

export const INBOX_WORKFLOW_DEFAULTS = {
  eyebrow: "How the shared inbox works",
  title: "From incoming message to meaningful customer interaction.",
  text: "A conversation should never depend on someone remembering to check a phone. Give your team a clear process for managing every enquiry.",
  steps: [
    { title: "A customer reaches out", text: "A customer sends a message to your connected WhatsApp Business number and it lands in your shared inbox.", image: "/assets/img/dashboard/inbox-step-1.webp", alt: "Shared inbox list with new customer chats" },
    { title: "Your team gets visibility", text: "The incoming conversation is accessible to authorised team members in one central workspace.", image: "/assets/img/dashboard/inbox-step-2.webp", alt: "Open WhatsApp conversation in the shared inbox" },
    { title: "The right person takes ownership", text: "Assign the enquiry to the relevant agent or team member based on the nature of the request.", image: "/assets/img/dashboard/inbox-step-3.webp", alt: "Assign conversation menu listing available agents" },
    { title: "The conversation moves forward", text: "Your team responds with the relevant customer context and continues the interaction.", image: "/assets/img/dashboard/inbox-step-4.webp", alt: "Contacts with lead stage, owner and follow-up dates" },
    { title: "Your business stays in control", text: "Keep conversations organised and measurable, so follow-ups stay on track.", image: "/assets/img/dashboard/inbox-step-5.webp", alt: "Team inbox analytics with ticket status charts" },
  ],
};
export type InboxWorkflow = typeof INBOX_WORKFLOW_DEFAULTS;

export const INBOX_INDUSTRIES_DEFAULTS = {
  title: "Built for Businesses Where Every Customer Conversation Matters.",
  text: "Whether you are converting enquiries, assisting existing customers or managing ongoing relationships, your team needs a reliable way to handle communication.",
  items: [
    { title: "E-commerce & Retail", text: "Manage product enquiries, purchase questions, order-related conversations and post-purchase assistance. Help sales and support teams coordinate around the customer journey.", image: "/assets/img/products/ind-ecommerce.webp", alt: "Online clothing-brand owner packing a customer order", chip: "Order update sent to Priya" },
    { title: "Education & EdTech", text: "Organise admission enquiries, course-related questions, counselling conversations and student support. Help your team manage prospective students without losing track of follow-ups.", image: "/assets/img/products/ind-education.webp", alt: "Admissions counsellor talking with a student and her father", chip: "Demo class booked" },
    { title: "Healthcare & Wellness", text: "Coordinate appointment enquiries, service-related questions and patient communication through a more structured team workflow. Handle sensitive customer information in accordance with applicable privacy and compliance requirements.", image: "/assets/img/products/ind-healthcare.webp", alt: "Clinic receptionist confirming a patient appointment on the phone", chip: "Appointment confirmed · 11:30 AM" },
    { title: "Travel & Hospitality", text: "Manage booking enquiries, reservation questions, itinerary assistance and guest communication. Keep conversations accessible to the people responsible for customer service.", image: "/assets/img/products/ind-travel.webp", alt: "Hotel front-desk staff welcoming a family with luggage", chip: "Booking confirmed · 2 nights" },
    { title: "Real Estate", text: "Organise property enquiries, site-visit requests, lead conversations and sales follow-ups. Give your sales team a common place to manage prospective buyers.", image: "/assets/img/products/ind-realestate.webp", alt: "Real-estate agent showing a new apartment to a young couple", chip: "Site visit scheduled · Sat 4 PM" },
    { title: "Agencies & Service Businesses", text: "Coordinate incoming leads, client requests and ongoing service conversations across account managers, sales representatives and support teams.", image: "/assets/img/products/ind-agency.webp", alt: "Small agency team collaborating at a shared desk", chip: "New lead assigned to Aman" },
  ],
};
export type InboxIndustries = typeof INBOX_INDUSTRIES_DEFAULTS;

export const INBOX_ECOSYSTEM_DEFAULTS = {
  title: "Your Shared Inbox Is Where Conversations Happen. AI GreenTick Helps You Manage What Happens Next.",
  text: "Customer communication doesn't begin and end with a reply. It moves through marketing, enquiries, automation, sales and ongoing support.",
  text2: "AI GreenTick brings these capabilities together in one WhatsApp communication platform.",
  items: [
    { title: "WhatsApp Business API", text: "Connect your business to the WhatsApp Business Platform and establish the foundation for scalable customer communication.", href: "/product/whatsapp-api" },
    { title: "Campaigns & Broadcasts", text: "Start customer conversations at scale with WhatsApp marketing campaigns, promotional messages and business updates.", href: "/product/campaigns" },
    { title: "Chatbot & Flow Builder", text: "Automate routine interactions, guide customers through predefined journeys and support your team with automated communication.", href: "/product/chatbot" },
    { title: "Contacts & CRM", text: "Organise customer information, manage contact records and build a more structured view of your audience.", href: "/#feature" },
    { title: "Catalogue & Commerce", text: "Connect product discovery and customer conversations to your commerce journey.", href: "/#feature" },
  ],
};
export type InboxEcosystem = typeof INBOX_ECOSYSTEM_DEFAULTS;

export const INBOX_FAQ_DEFAULTS: ProductFaqData = {
  items: [
    { q: "What is a WhatsApp Shared Inbox?", a: "A WhatsApp Shared Inbox is a central workspace where multiple authorised team members can access and manage customer conversations connected to a business's WhatsApp Business API number. It allows businesses to coordinate communication without depending on one person's device." },
    { q: "How does a WhatsApp Team Inbox work?", a: "When a customer sends a message to your connected WhatsApp Business number, the conversation appears in the shared inbox. Team members can access the conversation and, where supported, assign it to the appropriate agent for handling." },
    { q: "Can multiple agents manage the same WhatsApp number?", a: "Yes. A shared inbox enables multiple authorised team members to manage conversations associated with one connected WhatsApp Business API number." },
    { q: "Can I assign customer conversations to different agents?", a: "AI GreenTick's shared inbox is designed to support team-based conversation management. Agent assignment helps businesses establish responsibility for customer enquiries. The available assignment options depend on the configured product capabilities." },
    { q: "Is a shared inbox useful for both sales and customer support?", a: "Absolutely. Sales teams can manage prospective customer enquiries and purchase conversations, while support teams can handle service requests and existing customer queries. Both can work from a common communication workspace." },
    { q: "Can I manage customer contacts from the shared inbox?", a: "AI GreenTick includes Contacts & CRM capabilities that help businesses organise customer information. Contact records, tags and attributes can support a more structured customer communication workflow." },
    { q: "Can I automate WhatsApp replies while using the shared inbox?", a: "AI GreenTick also offers Chatbot & Flow Builder capabilities. These can support automated interactions alongside conversations managed by your team, depending on the configured workflow." },
    { q: "Do I need WhatsApp Business API to use AI GreenTick's Shared Inbox?", a: "AI GreenTick's shared inbox is designed to work with a connected WhatsApp Business API account. You can set up your WhatsApp Business API account independently or seek assistance from the AI GreenTick team." },
    { q: "What is the difference between the WhatsApp Business App and a WhatsApp Shared Inbox?", a: "The WhatsApp Business App is primarily designed for businesses managing communication through the app. A shared inbox connected to the WhatsApp Business Platform provides a more structured environment for multiple team members to access and manage customer conversations." },
    { q: "Can I use AI GreenTick for both WhatsApp marketing and customer support?", a: "Yes. AI GreenTick brings together Campaigns & Broadcasts and Shared Inbox capabilities, allowing businesses to manage outbound marketing communication as well as incoming customer conversations from the same platform." },
  ],
};

export const INBOX_CTA_DEFAULTS: ProductCtaData = {
  eyebrow: "",
  title: "Your Customers Are Already Messaging You. Give Your Team a Better Way to Respond.",
  paragraphs: [
    { text: "Bring your customer conversations together, give your team clear ownership and manage WhatsApp communication from one organised workspace." },
    { text: "Start building a more coordinated customer communication process with AI GreenTick." },
  ],
  primaryLabel: "Start Free Trial",
  primaryHref: SIGNUP_HREF,
  secondaryLabel: "Book a Personalised Demo",
  secondaryHref: "/book-a-demo",
  note: "",
};

export const inboxHero = def("inbox.hero", PAGE, "Top banner", INBOX_HERO_DEFAULTS, PRODUCT_HERO_FIELDS);
export const inboxProblem = def("inbox.problem", PAGE, "The problem", INBOX_PROBLEM_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "more", type: "textarea", label: "Second paragraph", min: 1, max: 500 },
  { name: "quote", type: "text", label: "Highlighted quote", min: 1, max: 200 },
  { name: "photo", type: "image", label: "Photo" },
  { name: "photoAlt", type: "text", label: "Photo description (for screen readers)", max: 200 },
  {
    name: "pops",
    type: "list",
    label: "Small pop-up notes on the photo",
    max: 4,
    fields: [
      { name: "title", type: "text", label: "Heading", min: 1, max: 60 },
      { name: "body", type: "text", label: "Text", min: 1, max: 120 },
    ],
  },
  { name: "items", type: "list", label: "Problem cards", max: 5, fields: CARD_FIELDS },
  { name: "bar", type: "text", label: "Green bar text", min: 1, max: 200 },
]);
export const inboxValue = def("inbox.value", PAGE, "The solution", INBOX_VALUE_DEFAULTS, [
  ...HEAD_FIELDS,
  { name: "image", type: "image", label: "Big card: screen picture" },
  { name: "imageAlt", type: "text", label: "Big card: picture description (for screen readers)", max: 200 },
  { name: "items", type: "list", label: "Cards (the first is the big card)", max: 4, fields: CARD_FIELDS },
  { name: "greenTitle", type: "text", label: "Green card: heading", min: 1, max: 100 },
  { name: "greenText", type: "textarea", label: "Green card: text", min: 1, max: 300 },
]);
export const inboxWorkspace = def("inbox.workspace", PAGE, "What your team gets", INBOX_WORKSPACE_DEFAULTS, [
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 500 },
  { name: "items", type: "list", label: "Numbered cards", max: 12, fields: CARD_FIELDS },
]);
export const inboxWorkflow = def("inbox.workflow", PAGE, "How it works, step by step", INBOX_WORKFLOW_DEFAULTS, [
  ...HEAD_FIELDS,
  {
    name: "steps",
    type: "list",
    label: "Steps",
    max: 5,
    fields: [
      ...CARD_FIELDS,
      { name: "image", type: "image", label: "Screen picture" },
      { name: "alt", type: "text", label: "Picture description (for screen readers)", max: 200 },
    ],
  },
]);
export const inboxIndustries = def("inbox.industries", PAGE, "Who it is for", INBOX_INDUSTRIES_DEFAULTS, [
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "text", type: "textarea", label: "Paragraph", min: 1, max: 500 },
  {
    name: "items",
    type: "list",
    label: "Industry cards",
    max: 6,
    fields: [
      ...CARD_FIELDS,
      { name: "image", type: "image", label: "Photo" },
      { name: "alt", type: "text", label: "Photo description (for screen readers)", max: 200 },
      { name: "chip", type: "text", label: "Small note on the photo", min: 1, max: 80 },
    ],
  },
]);
export const inboxEcosystem = def("inbox.ecosystem", PAGE, "Connected tools", INBOX_ECOSYSTEM_DEFAULTS, [
  { name: "title", type: "text", label: "Title", min: 1, max: 200 },
  { name: "text", type: "textarea", label: "First paragraph", min: 1, max: 400 },
  { name: "text2", type: "textarea", label: "Second paragraph (optional)", max: 400 },
  { name: "items", type: "list", label: "Cards", max: 5, fields: [...CARD_FIELDS, { name: "href", type: "link", label: "Card link" }] },
]);
export const inboxFaq = def("inbox.faq", PAGE, "Questions and answers", INBOX_FAQ_DEFAULTS, PRODUCT_FAQ_FIELDS);
export const inboxCta = def("inbox.cta", PAGE, "Closing banner", INBOX_CTA_DEFAULTS, PRODUCT_CTA_FIELDS);
