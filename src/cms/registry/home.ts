import type { SectionDef } from "@/lib/cms/schema";
import { homeHero } from "../sections/home-hero";

/** Home page sections. Owned by the "wire Home" branch: add one line per section (key: home.<section>). */
export const HOME_SECTIONS: SectionDef<any>[] = [homeHero]; // eslint-disable-line @typescript-eslint/no-explicit-any
