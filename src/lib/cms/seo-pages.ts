/**
 * Every public page the SEO editor lists. `title` and `description` repeat what the page file exports today,
 * for display only ("built-in value"). scripts/tests/b1.mjs fails when they drift from the page files.
 * `key` is the registry prefix (src/cms/registry/pages/<key>.ts) and the id used by /api/admin/seo/<key>.
 */
export type SeoPage = { key: string; path: string; label: string; file: string; title: string; description: string };

const ROOT_TITLE = "AI GreenTick - Official WhatsApp Business & Sales Platform";
const ROOT_DESC =
  "Convert everyday customer WhatsApp conversations into repeat sales through official API automation, shared inboxes, broadcast campaigns, and smart AI chatbots.";

export const SEO_PAGES: SeoPage[] = [
  { key: "home", path: "/", label: "Home", file: "src/app/layout.tsx", title: ROOT_TITLE, description: ROOT_DESC },
  { key: "about", path: "/about", label: "About", file: "src/app/about/page.tsx", title: "About Us", description: "Learn how AI GreenTick empowers modern businesses to turn WhatsApp into their highest-converting revenue and support channel." },
  { key: "agencies", path: "/agencies", label: "Agencies", file: "src/app/agencies/page.tsx", title: "WhatsApp Automation for Marketing Agencies & IT Companies", description: "Capture Click-to-WhatsApp leads, automate client campaigns, and scale agency recurring revenue." },
  { key: "blog", path: "/blog", label: "Blog", file: "src/app/blog/page.tsx", title: "Blog", description: "News and insights on WhatsApp marketing, automation and SaaS growth from the AI GreenTick team." },
  { key: "book-a-demo", path: "/book-a-demo", label: "Book a Demo", file: "src/app/book-a-demo/page.tsx", title: "Book a Personalised Demo", description: "Book a personalised demo of AI GreenTick. Discover how to manage WhatsApp customer conversations, launch campaigns, automate enquiries and unify your team inbox." },
  { key: "case-details", path: "/case-details", label: "Case details", file: "src/app/case-details/page.tsx", title: "Customer Story", description: "How a fast-growing D2C brand scaled WhatsApp revenue by 4.2x with AI GreenTick." },
  { key: "contact", path: "/contact", label: "Contact", file: "src/app/contact/page.tsx", title: "Contact Us", description: "Talk to the AI GreenTick team about WhatsApp Business API, campaigns, shared inbox and AI chatbots." },
  { key: "ecommerce", path: "/ecommerce", label: "E-commerce", file: "src/app/ecommerce/page.tsx", title: "E-commerce & Retail", description: "Official WhatsApp Business API automation, smart chatbots, and broadcast marketing built for modern growth teams." },
  { key: "education", path: "/education", label: "Education", file: "src/app/education/page.tsx", title: "WhatsApp for Education & Admissions", description: "Turn student enquiries into enrolments with automated WhatsApp admissions bots, counseling reminders, and fee alerts." },
  { key: "healthcare", path: "/healthcare", label: "Healthcare", file: "src/app/healthcare/page.tsx", title: "WhatsApp Business Platform for Healthcare", description: "Simplify patient communication, automate appointment reminders, and share lab reports securely on WhatsApp." },
  { key: "home-2", path: "/home-2", label: "Home 2", file: "src/app/home-2/page.tsx", title: "Platform Overview", description: "Explore the complete AI GreenTick WhatsApp Business & FinTech communication suite." },
  { key: "pricing", path: "/pricing", label: "Pricing", file: "src/app/pricing/page.tsx", title: "WhatsApp Business API Pricing & Plans", description: "Explore AI GreenTick pricing plans for WhatsApp Business API, broadcasts, chatbot automation, shared inbox, AI-powered messaging and customer engagement. Find the right plan for your business." },
  { key: "product-campaigns", path: "/product/campaigns", label: "Product: Campaigns", file: "src/app/product/campaigns/page.tsx", title: "WhatsApp Marketing Software | Broadcast Campaigns & Bulk Messaging", description: "Run high-converting WhatsApp broadcast campaigns with 98% open rates, smart segmentation, and real-time ROI tracking." },
  { key: "product-chatbot", path: "/product/chatbot", label: "Product: Chatbot", file: "src/app/product/chatbot/page.tsx", title: "WhatsApp Chatbot Builder & AI Automation Software", description: "Build no-code WhatsApp chatbots and AI automation flows to qualify leads, answer FAQs, and book appointments 24/7." },
  { key: "product-inbox", path: "/product/inbox", label: "Product: Inbox", file: "src/app/product/inbox/page.tsx", title: "WhatsApp Shared Inbox for Teams", description: "Manage every customer WhatsApp conversation in one shared team workspace with smart routing, internal notes, and SLA tracking." },
  { key: "product-whatsapp-api", path: "/product/whatsapp-api", label: "Product: WhatsApp API", file: "src/app/product/whatsapp-api/page.tsx", title: "WhatsApp Business API Platform & Provider", description: "Official Meta WhatsApp Business API platform to connect, communicate, and grow with 99.9% uptime and Green Tick verification." },
  { key: "restaurants", path: "/restaurants", label: "Restaurants", file: "src/app/restaurants/page.tsx", title: "WhatsApp Automation for Restaurants", description: "Turn conversations into direct orders, manage table bookings, and run zero-commission loyalty campaigns on WhatsApp." },
  { key: "team", path: "/team", label: "Team", file: "src/app/team/page.tsx", title: "Our Team", description: "Meet the builders, engineers, and customer growth specialists behind AI GreenTick." },
];

export const seoPageByKey = (key: string) => SEO_PAGES.find((p) => p.key === key);
export const seoPageByPath = (path: string) => SEO_PAGES.find((p) => p.path === path);
