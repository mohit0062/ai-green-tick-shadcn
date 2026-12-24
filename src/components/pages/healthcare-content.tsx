// Text, links and pictures come from the CMS sections healthcare.* (defaults = the original page).
import { getSection } from "@/lib/cms/get-section";
import { BubbleHero, CardsBlock, FeaturesBlock, InboxBlock, Cta } from "@/components/pages/industry-parts";
import { HEALTHCARE_HERO_DEFAULTS } from "@/cms/sections/healthcare-hero";
import { HEALTHCARE_SOLUTION_DEFAULTS } from "@/cms/sections/healthcare-solution";
import { HEALTHCARE_FEATURES_DEFAULTS } from "@/cms/sections/healthcare-features";
import { HEALTHCARE_AUDIENCE_DEFAULTS } from "@/cms/sections/healthcare-audience";
import { HEALTHCARE_AUTOMATION_DEFAULTS } from "@/cms/sections/healthcare-automation";
import { HEALTHCARE_INBOX_DEFAULTS } from "@/cms/sections/healthcare-inbox";
import { HEALTHCARE_SUPPORT_DEFAULTS } from "@/cms/sections/healthcare-support";
import { HEALTHCARE_CTA_DEFAULTS } from "@/cms/sections/healthcare-cta";

export async function HealthcareContent() {
  const [hero, solution, features, audience, automation, inbox, support, cta] = await Promise.all([
    getSection("healthcare.hero", HEALTHCARE_HERO_DEFAULTS),
    getSection("healthcare.solution", HEALTHCARE_SOLUTION_DEFAULTS),
    getSection("healthcare.features", HEALTHCARE_FEATURES_DEFAULTS),
    getSection("healthcare.audience", HEALTHCARE_AUDIENCE_DEFAULTS),
    getSection("healthcare.automation", HEALTHCARE_AUTOMATION_DEFAULTS),
    getSection("healthcare.inbox", HEALTHCARE_INBOX_DEFAULTS),
    getSection("healthcare.support", HEALTHCARE_SUPPORT_DEFAULTS),
    getSection("healthcare.cta", HEALTHCARE_CTA_DEFAULTS),
  ]);
  return (
    <div id="education-page" className="solution-page healthcare-page">
      <BubbleHero id="healthcare" d={hero} />
      <CardsBlock
        id="solution"
        d={solution}
        kind="problem"
        icons={["hospital", "calendar", "bell", "heart"]}
        introStyle="copy"
      />
      <FeaturesBlock
        id="feature"
        className="ed-soft"
        d={features}
        dims={[[1440, 780], [960, 640], [960, 680], [960, 680], [960, 680], [1440, 780]]}
      />
      <CardsBlock
        id="audience"
        d={audience}
        kind="hc"
        icons={["hospital", "stethoscope", "tooth", "flask-vial", "heart-pulse", "video"]}
      />
      <CardsBlock
        id="automation"
        className="ed-mint"
        d={automation}
        kind="hc"
        icons={["calendar-check", "bell", "bullhorn", "circle-question", "comment-medical", "heart-pulse"]}
      />
      <InboxBlock id="team-inbox" className="ed-soft" d={inbox} variant="hc" />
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
