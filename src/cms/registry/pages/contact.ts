import type { SectionDef } from "@/lib/cms/schema";
import { contactDetails } from "../../sections/contact-details";
import { contactHero } from "../../sections/contact-hero";

/** Sections of /contact (not the form, which belongs to part A). Keys: contact.<section>. */
export const CONTACT_SECTIONS: SectionDef<any>[] = [contactHero, contactDetails]; // eslint-disable-line @typescript-eslint/no-explicit-any
