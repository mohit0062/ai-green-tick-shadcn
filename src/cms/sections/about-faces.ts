import type { FieldDef, SectionDef } from "@/lib/cms/schema";

const face = (n: number) => ({ image: `/assets/img/team/img${String(n).padStart(2, "0")}.png` });
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => face(from + i));

/** Two scrolling rows of team photos. Row 1 moves left, row 2 moves right. */
export const ABOUT_FACES_DEFAULTS = {
  title: "The Faces Behind AI GreenTick",
  alt: "Team member",
  rowOne: range(1, 11),
  rowTwo: range(12, 23),
};
export type AboutFaces = typeof ABOUT_FACES_DEFAULTS;

const rowFields: FieldDef[] = [{ name: "image", type: "image", label: "Photo" }];

export const aboutFaces: SectionDef<AboutFaces> = {
  key: "about.faces",
  label: "Team faces",
  page: "About",
  defaults: ABOUT_FACES_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 160 },
    { name: "alt", type: "text", label: "Photo description for every face (alt text)", min: 0, max: 200 },
    { name: "rowOne", type: "list", label: "Row 1 (moves left)", max: 40, fields: rowFields },
    { name: "rowTwo", type: "list", label: "Row 2 (moves right)", max: 40, fields: rowFields },
  ],
};
