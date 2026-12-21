/**
 * Single source of truth for the site menu: header (desktop + mobile) and footer.
 * Follows the doc "Home Page, Section 01".
 *
 * Rules from the doc:
 *  - A page that is not built yet links to its card / section on the homepage.
 *  - `hidden: true` items stay out of the header and footer until the page is ready.
 */
export type NavLink = {
  title: string;
  href: string;
  description?: string;
  icon: string;
  /** Not shown anywhere until the page exists. Remove this flag (or set the real href) to show it. */
  hidden?: boolean;
};
/** Optional banner shown beside a dropdown's links. */
export type NavFeature = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  href: string;
  cta: string;
};
export type NavGroup = {
  label: string;
  items: NavLink[];
  /** Show the links in 2 columns (long lists). */
  columns?: 1 | 2;
  feature?: NavFeature;
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Product",
    columns: 2,
    feature: {
      eyebrow: "See it live",
      title: "One dashboard for every WhatsApp conversation",
      text: "Campaigns, inbox, chatbots and orders, all in one place.",
      image: "/assets/img/dashboard/greentick-01.webp",
      href: "/book-a-demo",
      cta: "Book a demo",
    },
    items: [
      { title: "WhatsApp Business API", href: "/product/whatsapp-api", icon: "fa-solid fa-code" },
      { title: "Campaigns & Broadcasts", href: "/product/campaigns", icon: "fa-solid fa-bullhorn" },
      { title: "Shared Team Inbox", href: "/product/inbox", icon: "fa-solid fa-inbox" },
      { title: "Chatbot & Flow Builder", href: "/product/chatbot", icon: "fa-solid fa-robot" },
      // No page yet: each links to its card on the homepage.
      { title: "AI Messages", href: "/#feature-ai-messages", icon: "fa-solid fa-wand-magic-sparkles" },
      { title: "Catalogue & Commerce", href: "/#feature-catalogue-commerce", icon: "fa-solid fa-bag-shopping" },
      { title: "Ads Manager", href: "/#feature-ads-manager", icon: "fa-solid fa-bullseye" },
      { title: "Contacts & CRM", href: "/#feature-contacts-crm", icon: "fa-solid fa-address-book" },
      { title: "Integrations", href: "/#integrations", icon: "fa-solid fa-plug" },
      { title: "Analytics & Reports", href: "/#feature", icon: "fa-solid fa-chart-line" },
      { title: "Mobile App", href: "/#feature", icon: "fa-solid fa-mobile-screen" },
    ],
  },
  {
    label: "Solutions",
    feature: {
      eyebrow: "Built for your industry",
      title: "Turn enquiries into customers on WhatsApp",
      text: "Ready-made flows for schools, clinics, restaurants and agencies.",
      image: "/assets/img/dashboard/greentick-04.webp",
      href: "/pricing",
      cta: "View pricing",
    },
    items: [
      { title: "E-commerce & Retail", href: "/ecommerce", icon: "fa-solid fa-store" },
      { title: "Education & EdTech", href: "/education", icon: "fa-solid fa-graduation-cap" },
      { title: "Professional Services", href: "/#industries", icon: "fa-solid fa-briefcase" },
      { title: "Restaurants & Hospitality", href: "/restaurants", icon: "fa-solid fa-utensils" },
      { title: "Healthcare", href: "/healthcare", icon: "fa-solid fa-heart-pulse" },
      { title: "Marketing Agencies", href: "/agencies", icon: "fa-solid fa-building" },
    ],
  },
  {
    label: "Resources",
    items: [
      { title: "Blog", href: "/blog", icon: "fa-solid fa-newspaper" },
      // Hidden until the Help Centre page exists.
      { title: "Help Centre", href: "/help", icon: "fa-solid fa-headset", hidden: true },
      // Hidden until the YouTube playlist is live. Then set href to the playlist URL and remove `hidden`.
      { title: "Tutorials", href: "#", icon: "fa-solid fa-book-open", hidden: true },
      { title: "FAQs", href: "/#faq", icon: "fa-solid fa-circle-question" },
    ],
  },
  {
    label: "Company",
    items: [
      { title: "About Us", href: "/about", icon: "fa-solid fa-users" },
      { title: "Book a Demo", href: "/book-a-demo", icon: "fa-solid fa-calendar-check" },
      { title: "Contact Us", href: "/contact", icon: "fa-solid fa-envelope" },
      // Hidden until we are hiring.
      { title: "Careers", href: "/career", icon: "fa-solid fa-briefcase", hidden: true },
      { title: "Pricing", href: "/pricing", icon: "fa-solid fa-tags" },
    ],
  },
];

/** Top-level order of the main menu: dropdown labels and plain links. */
export const NAV_ORDER: string[] = ["Product", "Solutions", "Pricing", "Resources", "Company"];

export const NAV_LINKS: { title: string; href: string }[] = [{ title: "Pricing", href: "/pricing" }];

/** Header and footer use this: groups with the hidden items removed. */
export const VISIBLE_NAV_GROUPS: NavGroup[] = NAV_GROUPS.map((g) => ({
  ...g,
  items: g.items.filter((i) => !i.hidden),
}));
