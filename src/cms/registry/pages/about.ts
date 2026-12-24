import type { SectionDef } from "@/lib/cms/schema";
import { aboutHero } from "../../sections/about-hero";
import { aboutGallery } from "../../sections/about-gallery";
import { aboutMission } from "../../sections/about-mission";
import { aboutFaces } from "../../sections/about-faces";

/** Sections of /about, in page order. Keys: about.<section>. */
export const ABOUT_SECTIONS: SectionDef<any>[] = [aboutHero, aboutGallery, aboutMission, aboutFaces]; // eslint-disable-line @typescript-eslint/no-explicit-any
