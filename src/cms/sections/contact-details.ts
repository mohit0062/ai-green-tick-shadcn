import type { SectionDef } from "@/lib/cms/schema";

/** Contact details left of the form. The form itself (right side) belongs to part A. */
export const CONTACT_DETAILS_DEFAULTS = {
  title: "We are excited to connect and support smarter communication",
  methods: [
    {
      label: "Email",
      icon: "fa-solid fa-envelope",
      lines: [
        { text: "contact@aigreentick.com", href: "mailto:contact@aigreentick.com" },
        { text: "sales@aigreentick.com", href: "mailto:sales@aigreentick.com" },
      ],
    },
  ],
  socialTitle: "Social network",
  socials: [
    { icon: "fa-brands fa-facebook-f", label: "Facebook" },
    { icon: "fa-brands fa-instagram", label: "Instagram" },
    { icon: "fa-brands fa-linkedin-in", label: "LinkedIn" },
  ],
  privacyNote: "Please avoid sharing sensitive or confidential information through our contact details or form submission.",
};
export type ContactDetails = typeof CONTACT_DETAILS_DEFAULTS;

export const contactDetails: SectionDef<ContactDetails> = {
  key: "contact.details",
  label: "Contact details",
  page: "Contact",
  defaults: CONTACT_DETAILS_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    {
      name: "methods",
      type: "list",
      label: "Ways to reach us",
      max: 8,
      fields: [
        { name: "label", type: "text", label: "Label (e.g. Email, Phone)", min: 1, max: 40 },
        { name: "icon", type: "text", label: "Icon class (Font Awesome)", min: 1, max: 60 },
        {
          name: "lines",
          type: "list",
          label: "Lines",
          max: 6,
          fields: [
            { name: "text", type: "text", label: "Text", min: 1, max: 200 },
            { name: "href", type: "link", label: "Link (optional, e.g. mailto: or tel:)" },
          ],
        },
      ],
    },
    { name: "socialTitle", type: "text", label: "Social heading", min: 1, max: 60 },
    {
      name: "socials",
      type: "list",
      label: "Social icons (not linked yet)",
      max: 8,
      fields: [
        { name: "icon", type: "text", label: "Icon class (Font Awesome)", min: 1, max: 60 },
        { name: "label", type: "text", label: "Name", min: 1, max: 40 },
      ],
    },
    { name: "privacyNote", type: "textarea", label: "Privacy note", min: 1, max: 300 },
  ],
};
