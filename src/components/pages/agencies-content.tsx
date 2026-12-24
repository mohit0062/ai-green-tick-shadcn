// Text, links and pictures come from the CMS sections agencies.* (defaults = the original page).
import { getSection } from "@/lib/cms/get-section";
import { BubbleHero, CardsBlock, FeaturesBlock, Cta } from "@/components/pages/industry-parts";
import { AGENCIES_HERO_DEFAULTS } from "@/cms/sections/agencies-hero";
import { AGENCIES_SOLUTION_DEFAULTS } from "@/cms/sections/agencies-solution";
import { AGENCIES_AUDIENCE_DEFAULTS } from "@/cms/sections/agencies-audience";
import { AGENCIES_TECHNOLOGY_DEFAULTS } from "@/cms/sections/agencies-technology";
import { AGENCIES_FEATURES_DEFAULTS } from "@/cms/sections/agencies-features";
import { AGENCIES_JOURNEY_DEFAULTS } from "@/cms/sections/agencies-journey";
import { AGENCIES_SUPPORT_DEFAULTS } from "@/cms/sections/agencies-support";
import { AGENCIES_CTA_DEFAULTS } from "@/cms/sections/agencies-cta";

export async function AgenciesContent() {
  const [hero, solution, audience, technology, features, journey, support, cta] = await Promise.all([
    getSection("agencies.hero", AGENCIES_HERO_DEFAULTS),
    getSection("agencies.solution", AGENCIES_SOLUTION_DEFAULTS),
    getSection("agencies.audience", AGENCIES_AUDIENCE_DEFAULTS),
    getSection("agencies.technology", AGENCIES_TECHNOLOGY_DEFAULTS),
    getSection("agencies.features", AGENCIES_FEATURES_DEFAULTS),
    getSection("agencies.journey", AGENCIES_JOURNEY_DEFAULTS),
    getSection("agencies.support", AGENCIES_SUPPORT_DEFAULTS),
    getSection("agencies.cta", AGENCIES_CTA_DEFAULTS),
  ]);
  return (
    <div id="education-page" className="solution-page healthcare-page agencies-page">
      <BubbleHero id="agencies" d={hero} />
      <CardsBlock
        id="solution"
        d={solution}
        kind="problem"
        icons={["clock", "chat", "inbox", "megaphone"]}
        introStyle="copy"
      />
      <CardsBlock
        id="audience"
        d={audience}
        kind="hc"
        icons={["magnet", "clock", "bullhorn", "inbox", "robot", "handshake"]}
      />
      <CardsBlock
        id="technology"
        className="ed-mint"
        d={technology}
        kind="hc"
        icons={["comments", "route", "headset", "bell", "calendar-check", "heart"]}
      />
      <FeaturesBlock
        id="feature"
        className="ed-soft"
        d={features}
        dims={[[1440, 820], [960, 640], [960, 640], [960, 640], [960, 640], [1440, 820]]}
      />
      <CardsBlock
        id="journey"
        d={journey}
        kind="hc"
        gridClass="agency-journey"
        icons={["magnet", "comments", "clock", "headset", "heart"]}
      />
      <CardsBlock
        id="support"
        d={support}
        kind="support"
        icons={["map", "sliders", "headset", "table-columns"]}
      />
      <Cta d={cta} />
    </div>
  );
}
