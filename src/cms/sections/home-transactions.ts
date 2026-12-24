import type { FieldDef, SectionDef } from "@/lib/cms/schema";

/** Sample data (not real orders). Two scrolling rows of "Verified Order" cards. `avatar` is 01 to 07, `bg` is a theme class. */
export const HOME_TRANSACTIONS_DEFAULTS = {
  label: "Verified Order",
  rowOne: [
    { name: "Rahul Sharma", avatar: "01", bg: "bg-Pale2", amount: "₹1,499" },
    { name: "Sneha Iyer", avatar: "02", bg: "bg-sky", amount: "₹2,850" },
    { name: "Vikram Singh", avatar: "03", bg: "bg-brown", amount: "₹12,400" },
    { name: "Rohan Mehta", avatar: "04", bg: "bg-Pale", amount: "₹45,999" },
  ],
  rowTwo: [
    { name: "Aditya Joshi", avatar: "05", bg: "bg-Pale2", amount: "₹3,299" },
    { name: "Karan Malhotra", avatar: "06", bg: "bg-sky", amount: "₹8,750" },
    { name: "Priya Patel", avatar: "07", bg: "bg-brown", amount: "₹6,999" },
    { name: "Amit Verma", avatar: "01", bg: "bg-Pale", amount: "₹18,500" },
  ],
};
export type HomeTransactions = typeof HOME_TRANSACTIONS_DEFAULTS;

const rowFields: FieldDef[] = [
  { name: "name", type: "text", label: "Name", min: 1, max: 80 },
  {
    name: "avatar",
    type: "select",
    label: "Avatar picture",
    options: ["01", "02", "03", "04", "05", "06", "07"].map((v) => ({ value: v, label: `Avatar ${v}` })),
  },
  {
    name: "bg",
    type: "select",
    label: "Avatar colour",
    options: [
      { value: "bg-Pale2", label: "Pale green" },
      { value: "bg-sky", label: "Sky" },
      { value: "bg-brown", label: "Brown" },
      { value: "bg-Pale", label: "Pale" },
    ],
  },
  { name: "amount", type: "text", label: "Amount", min: 1, max: 30 },
];

export const homeTransactions: SectionDef<HomeTransactions> = {
  key: "home.transactions",
  label: "Verified orders strip (sample data)",
  page: "Home",
  defaults: HOME_TRANSACTIONS_DEFAULTS,
  fields: [
    { name: "label", type: "text", label: "Small text under each name", min: 1, max: 60 },
    { name: "rowOne", type: "list", label: "Row 1", max: 12, fields: [...rowFields] },
    { name: "rowTwo", type: "list", label: "Row 2", max: 12, fields: [...rowFields] },
  ],
};
