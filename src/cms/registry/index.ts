import type { SectionDef } from "@/lib/cms/schema";
import { HOME_SECTIONS } from "./home";
import { PAGE_SECTIONS } from "./pages";

/** Every editable section. Client-safe (no server imports). */
export const SECTIONS: SectionDef<any>[] = [...HOME_SECTIONS, ...PAGE_SECTIONS]; // eslint-disable-line @typescript-eslint/no-explicit-any

export const getSectionDef = (key: string) => SECTIONS.find((s) => s.key === key);
