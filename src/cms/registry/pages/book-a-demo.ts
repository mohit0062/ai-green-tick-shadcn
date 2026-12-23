import type { SectionDef } from "@/lib/cms/schema";
import { bookademoCta } from "../../sections/bookademo-cta";
import { bookademoFaq } from "../../sections/bookademo-faq";
import { bookademoFeatures } from "../../sections/bookademo-features";
import { bookademoGoals } from "../../sections/bookademo-goals";
import { bookademoHero } from "../../sections/bookademo-hero";
import { bookademoMigration } from "../../sections/bookademo-migration";
import { bookademoWhy } from "../../sections/bookademo-why";

/** Sections of /book-a-demo (not the form, which belongs to part A). Keys: bookademo.<section>. */
export const BOOK_A_DEMO_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  bookademoHero,
  bookademoFeatures,
  bookademoGoals,
  bookademoMigration,
  bookademoWhy,
  bookademoFaq,
  bookademoCta,
];
