import type { SectionDef } from "@/lib/cms/schema";

/** Row of four tall photos under the hero. */
export const ABOUT_GALLERY_DEFAULTS = {
  photos: [
    { image: "/assets/img/about/ab-img01.jpg", alt: "Life at AI GreenTick" },
    { image: "/assets/img/about/ab-img02.jpg", alt: "Life at AI GreenTick" },
    { image: "/assets/img/about/ab-img03.jpg", alt: "Life at AI GreenTick" },
    { image: "/assets/img/about/ab-img04.jpg", alt: "Life at AI GreenTick" },
  ],
};
export type AboutGallery = typeof ABOUT_GALLERY_DEFAULTS;

export const aboutGallery: SectionDef<AboutGallery> = {
  key: "about.gallery",
  label: "Photo row",
  page: "About",
  defaults: ABOUT_GALLERY_DEFAULTS,
  fields: [
    {
      name: "photos",
      type: "list",
      label: "Photos (4 fit the row on desktop)",
      max: 8,
      fields: [
        { name: "image", type: "image", label: "Photo" },
        { name: "alt", type: "text", label: "Photo description (alt text)", min: 0, max: 200 },
      ],
    },
  ],
};
