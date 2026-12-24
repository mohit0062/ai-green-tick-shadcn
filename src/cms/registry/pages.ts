import type { SectionDef } from "@/lib/cms/schema";
import { ABOUT_SECTIONS } from "./pages/about";
import { AGENCIES_SECTIONS } from "./pages/agencies";
import { BLOG_SECTIONS } from "./pages/blog";
import { BOOK_A_DEMO_SECTIONS } from "./pages/book-a-demo";
import { BRAND_KIT_SECTIONS } from "./pages/brand-kit";
import { BROCHURE_SECTIONS } from "./pages/brochure";
import { CAROUSEL_SECTIONS } from "./pages/carousel";
import { CASE_DETAILS_SECTIONS } from "./pages/case-details";
import { CONTACT_SECTIONS } from "./pages/contact";
import { ECOMMERCE_SECTIONS } from "./pages/ecommerce";
import { EDUCATION_SECTIONS } from "./pages/education";
import { ERROR_SECTIONS } from "./pages/error";
import { HEALTHCARE_SECTIONS } from "./pages/healthcare";
import { PRICING_SECTIONS } from "./pages/pricing";
import { PRODUCT_CAMPAIGNS_SECTIONS } from "./pages/product-campaigns";
import { PRODUCT_CHATBOT_SECTIONS } from "./pages/product-chatbot";
import { PRODUCT_INBOX_SECTIONS } from "./pages/product-inbox";
import { PRODUCT_WHATSAPP_API_SECTIONS } from "./pages/product-whatsapp-api";
import { RESTAURANTS_SECTIONS } from "./pages/restaurants";
import { TEAM_SECTIONS } from "./pages/team";

/** Sections of every non-Home page. One file per page in ./pages (key: <page>.<section>, e.g. pricing.plans). */
export const PAGE_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  ...ABOUT_SECTIONS,
  ...AGENCIES_SECTIONS,
  ...BLOG_SECTIONS,
  ...BOOK_A_DEMO_SECTIONS,
  ...BRAND_KIT_SECTIONS,
  ...BROCHURE_SECTIONS,
  ...CAROUSEL_SECTIONS,
  ...CASE_DETAILS_SECTIONS,
  ...CONTACT_SECTIONS,
  ...ECOMMERCE_SECTIONS,
  ...EDUCATION_SECTIONS,
  ...ERROR_SECTIONS,
  ...HEALTHCARE_SECTIONS,
  ...PRICING_SECTIONS,
  ...PRODUCT_CAMPAIGNS_SECTIONS,
  ...PRODUCT_CHATBOT_SECTIONS,
  ...PRODUCT_INBOX_SECTIONS,
  ...PRODUCT_WHATSAPP_API_SECTIONS,
  ...RESTAURANTS_SECTIONS,
  ...TEAM_SECTIONS,
];
