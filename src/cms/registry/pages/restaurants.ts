import type { SectionDef } from "@/lib/cms/schema";
import { restaurantsHero } from "../../sections/restaurants-hero";
import { restaurantsJourney } from "../../sections/restaurants-journey";
import { restaurantsFeatures } from "../../sections/restaurants-features";
import { restaurantsAudience } from "../../sections/restaurants-audience";
import { restaurantsRepeat } from "../../sections/restaurants-repeat";
import { restaurantsAutomation } from "../../sections/restaurants-automation";
import { restaurantsSupport } from "../../sections/restaurants-support";
import { restaurantsCta } from "../../sections/restaurants-cta";

/** Sections of /restaurants, in page order. Keys: restaurants.<section>. */
export const RESTAURANTS_SECTIONS: SectionDef<any>[] = [ // eslint-disable-line @typescript-eslint/no-explicit-any
  restaurantsHero,
  restaurantsJourney,
  restaurantsFeatures,
  restaurantsAudience,
  restaurantsRepeat,
  restaurantsAutomation,
  restaurantsSupport,
  restaurantsCta,
];
