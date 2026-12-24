import type { FieldDef, SectionDef } from "@/lib/cms/schema";

/**
 * Brand strip. `logo` is a full image path. `kind` "file" shows the logo alone (it already holds the brand name),
 * "icon" shows a 36px icon with the name next to it, "text" shows only the name. `width` and `height` apply to "file".
 */
export const HOME_BRANDS_DEFAULTS = {
  before: "Trusted by",
  count: "300+",
  after: "global brands",
  rowOne: [
    { name: "Airbnb", color: "#FF5A5F", kind: "icon", logo: "/assets/img/brand/demo/airbnb.svg", width: 0, height: 0 },
    { name: "Shopify", color: "#7AB55C", kind: "icon", logo: "/assets/img/brand/demo/shopify.svg", width: 0, height: 0 },
    { name: "Domino's", color: "#006491", kind: "file", logo: "/assets/img/brand/demo/dominos.svg", width: 120, height: 28 },
    { name: "Swiggy", color: "#FC8019", kind: "icon", logo: "/assets/img/brand/demo/swiggy.svg", width: 0, height: 0 },
    { name: "MakeMyTrip", color: "#EB2026", kind: "file", logo: "/assets/img/brand/demo/makemytrip.svg", width: 120, height: 38 },
    { name: "Taj Hotels", color: "#8B6B3E", kind: "file", logo: "/assets/img/brand/demo/taj-hotels.svg", width: 50, height: 44 },
    { name: "Marriott", color: "#A70023", kind: "icon", logo: "/assets/img/brand/demo/marriott.svg", width: 0, height: 0 },
    { name: "Mahindra", color: "#DD052B", kind: "file", logo: "/assets/img/brand/demo/mahindra.svg", width: 150, height: 20 },
    { name: "Goibibo", color: "#2276E3", kind: "file", logo: "/assets/img/brand/demo/goibibo.svg", width: 110, height: 38 },
    { name: "GRRAS", color: "#1F2937", kind: "file", logo: "/assets/img/brand/demo/grras.svg", width: 60, height: 50 },
    { name: "Krutik", color: "#1F2937", kind: "file", logo: "/assets/img/brand/demo/krutik.png", width: 120, height: 40 },
  ],
  rowTwo: [
    { name: "KFC", color: "#F40027", kind: "file", logo: "/assets/img/brand/demo/kfc.svg", width: 80, height: 28 },
    { name: "Zendesk", color: "#03363D", kind: "icon", logo: "/assets/img/brand/demo/zendesk.svg", width: 0, height: 0 },
    { name: "OYO", color: "#EE2E24", kind: "file", logo: "/assets/img/brand/demo/oyo.svg", width: 90, height: 31 },
    { name: "Cafe Coffee Day", color: "#C4002B", kind: "file", logo: "/assets/img/brand/demo/cafe-coffee-day.svg", width: 42, height: 60 },
    { name: "Starbucks", color: "#006241", kind: "icon", logo: "/assets/img/brand/demo/starbucks.svg", width: 0, height: 0 },
    { name: "Lemon Tree Hotels", color: "#7AB51D", kind: "file", logo: "/assets/img/brand/demo/lemon-tree-hotels.png", width: 100, height: 40 },
    { name: "LNB", color: "#1F2937", kind: "text", logo: "", width: 0, height: 0 },
    { name: "AP2V", color: "#1F2937", kind: "file", logo: "/assets/img/brand/demo/ap2v.png", width: 110, height: 38 },
    { name: "Yatra", color: "#EA2330", kind: "file", logo: "/assets/img/brand/demo/yatra.svg", width: 90, height: 38 },
    { name: "Chaayos", color: "#5B7F2B", kind: "file", logo: "/assets/img/brand/demo/chaayos.png", width: 110, height: 26 },
    { name: "Global IT Providers (GIP)", color: "#1F2937", kind: "file", logo: "/assets/img/brand/demo/gip.png", width: 156, height: 29 },
  ],
};
export type HomeBrands = typeof HOME_BRANDS_DEFAULTS;

const logoFields: FieldDef[] = [
  { name: "name", type: "text", label: "Brand name", min: 1, max: 80 },
  { name: "color", type: "text", label: "Name colour (used when the name is shown as text), e.g. #1F2937", min: 4, max: 9 },
  {
    name: "kind",
    type: "select",
    label: "Logo style",
    options: [
      { value: "file", label: "Logo image alone" },
      { value: "icon", label: "Small icon plus name" },
      { value: "text", label: "Name only" },
    ],
  },
  { name: "logo", type: "image", label: "Logo image" },
  { name: "width", type: "number", label: "Width in px (logo image alone)", min: 0, max: 400, integer: true },
  { name: "height", type: "number", label: "Height in px (logo image alone)", min: 0, max: 200, integer: true },
];

export const homeBrands: SectionDef<HomeBrands> = {
  key: "home.brands",
  label: "Trusted brands",
  page: "Home",
  defaults: HOME_BRANDS_DEFAULTS,
  fields: [
    { name: "before", type: "text", label: "Heading, text before the number", min: 1, max: 60 },
    { name: "count", type: "text", label: "Heading number", min: 1, max: 20 },
    { name: "after", type: "text", label: "Heading, text after the number", min: 1, max: 60 },
    { name: "rowOne", type: "list", label: "Logo row 1 (moves left)", max: 30, fields: [...logoFields] },
    { name: "rowTwo", type: "list", label: "Logo row 2 (moves right)", max: 30, fields: [...logoFields] },
  ],
};
