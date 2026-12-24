// Text, links and pictures come from the CMS sections restaurants.* (defaults = the original page).
import { getSection } from "@/lib/cms/get-section";
import { BubbleHero, Block, Heading, CardsBlock, FeaturesBlock, Cta } from "@/components/pages/industry-parts";
import { RESTAURANTS_HERO_DEFAULTS } from "@/cms/sections/restaurants-hero";
import { RESTAURANTS_JOURNEY_DEFAULTS } from "@/cms/sections/restaurants-journey";
import { RESTAURANTS_FEATURES_DEFAULTS } from "@/cms/sections/restaurants-features";
import { RESTAURANTS_AUDIENCE_DEFAULTS } from "@/cms/sections/restaurants-audience";
import { RESTAURANTS_REPEAT_DEFAULTS } from "@/cms/sections/restaurants-repeat";
import { RESTAURANTS_AUTOMATION_DEFAULTS } from "@/cms/sections/restaurants-automation";
import { RESTAURANTS_SUPPORT_DEFAULTS } from "@/cms/sections/restaurants-support";
import { RESTAURANTS_CTA_DEFAULTS } from "@/cms/sections/restaurants-cta";

export async function RestaurantsContent() {
  const [hero, journey, features, audience, repeat, automation, support, cta] = await Promise.all([
    getSection("restaurants.hero", RESTAURANTS_HERO_DEFAULTS),
    getSection("restaurants.journey", RESTAURANTS_JOURNEY_DEFAULTS),
    getSection("restaurants.features", RESTAURANTS_FEATURES_DEFAULTS),
    getSection("restaurants.audience", RESTAURANTS_AUDIENCE_DEFAULTS),
    getSection("restaurants.repeat", RESTAURANTS_REPEAT_DEFAULTS),
    getSection("restaurants.automation", RESTAURANTS_AUTOMATION_DEFAULTS),
    getSection("restaurants.support", RESTAURANTS_SUPPORT_DEFAULTS),
    getSection("restaurants.cta", RESTAURANTS_CTA_DEFAULTS),
  ]);
  const gif = automation.image.startsWith("/assets/img/feature/") && automation.image.endsWith(".gif");
  return (
    <div id="education-page" className="solution-page healthcare-page restaurants-page">
      <BubbleHero id="restaurants" d={hero} />
      <CardsBlock
        id="solution"
        d={journey}
        kind="problem"
        icons={["discover", "utensils", "bell", "repeat"]}
        introStyle="copy"
      />
      <FeaturesBlock
        id="feature"
        className="ed-soft"
        d={features}
        dims={[[1440, 820], [940, 640], [940, 640], [940, 640], [940, 640], [1440, 780]]}
      />
      <CardsBlock
        id="audience"
        d={audience}
        kind="hc"
        icons={["utensils", "mug-hot", "box", "burger", "motorcycle", "bottle-water"]}
      />
      <CardsBlock
        id="repeat-orders"
        className="ed-mint"
        d={repeat}
        kind="hc"
        gridClass="food-repeat-grid"
        icons={["book-open", "rotate-left", "calendar-day", "comment-dots", "heart"]}
      />
      <Block id="automation" className="ed-soft">
        <div className="ed-inbox-grid">
          <div className="food-automation-copy">
            <Heading title={automation.title} />
            {automation.paragraphs.map((p, i) => (
              <p key={i} className="">
                {p.text}
              </p>
            ))}
          </div>
          <figure className="hc-inbox-art">
            {gif ? (
              <picture>
                <source media="(prefers-reduced-motion: reduce)" srcSet={automation.image.replace(/\.gif$/, ".webp")} />
                <img src={automation.image} width="1440" height="820" loading="lazy" decoding="async" alt={automation.alt} />
              </picture>
            ) : (
              <img src={automation.image} width="1440" height="820" loading="lazy" decoding="async" alt={automation.alt} />
            )}
            <figcaption>{automation.caption}</figcaption>
          </figure>
        </div>
        <dl className="food-tasks">
          {automation.tasks.map((t, i) => (
            <div key={i}>
              <dt>{t.title}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
        <div className="food-automation-summary">
          <p className="">{automation.summary}</p>
        </div>
      </Block>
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
