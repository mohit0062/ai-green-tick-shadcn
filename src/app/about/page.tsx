import type { Metadata } from "next";
import {
  Container,
  Marquee,
  PageHero,
  Section,
  SectionHeading,
  SiteImage,
} from "@/components/site";

import { seoFor } from "@/lib/cms/seo";
import { getSection } from "@/lib/cms/get-section";
import { ABOUT_HERO_DEFAULTS } from "@/cms/sections/about-hero";
import { ABOUT_GALLERY_DEFAULTS } from "@/cms/sections/about-gallery";
import { ABOUT_MISSION_DEFAULTS } from "@/cms/sections/about-mission";
import { ABOUT_FACES_DEFAULTS } from "@/cms/sections/about-faces";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/about", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "About Us",
  description:
    "Learn how AI GreenTick empowers modern businesses to turn WhatsApp into their highest-converting revenue and support channel.",
};

function FaceRow({ faces, alt, direction }: { faces: string[]; alt: string; direction: "left" | "right" }) {
  return (
    <Marquee direction={direction} speed={30}>
      {faces.map((src, i) => (
        <SiteImage key={`${src}-${i}`} src={src} alt={alt} className="mr-5 size-[100px] rounded-xl object-cover" />
      ))}
    </Marquee>
  );
}

/** Text and images come from the CMS sections about.hero, about.gallery, about.mission and about.faces (defaults = the original page). */
export default async function AboutPage() {
  const [hero, gallery, mission, faces] = await Promise.all([
    getSection("about.hero", ABOUT_HERO_DEFAULTS),
    getSection("about.gallery", ABOUT_GALLERY_DEFAULTS),
    getSection("about.mission", ABOUT_MISSION_DEFAULTS),
    getSection("about.faces", ABOUT_FACES_DEFAULTS),
  ]);
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleBefore}{" "}
            <video
              loop
              muted
              playsInline
              autoPlay
              poster={hero.poster}
              className="inline-block h-[0.75em] w-[1.7em] rounded-full object-cover align-middle"
            >
              <source src={hero.video} />
            </video>{" "}
            {hero.titleAfter}
          </>
        }
        description={hero.description}
      />

      <Section space="none">
        <Container className="flex flex-col gap-20">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-[30px]">
            {gallery.photos.map((p, i) => (
              <SiteImage
                key={i}
                src={p.image}
                alt={p.alt}
                className="aspect-[300/428] w-full rounded-2xl object-cover"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section space="lg">
        <Container className="flex flex-col items-center gap-10 text-center">
          <SectionHeading eyebrow={mission.eyebrow} title={mission.title} />
          <SiteImage src={mission.image} alt={mission.alt} className="w-full max-w-[900px]" />
          <div className="flex max-w-[860px] flex-col gap-6 text-base leading-relaxed text-body sm:text-lg">
            {mission.story.map((p, i) => (
              <p key={i}>{p.text}</p>
            ))}
          </div>
        </Container>
      </Section>

      <Section space="lg" className="overflow-hidden">
        <SectionHeading title={faces.title} className="mb-12" />
        <div className="flex flex-col gap-5 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <FaceRow faces={faces.rowOne.map((f) => f.image)} alt={faces.alt} direction="left" />
          <FaceRow faces={faces.rowTwo.map((f) => f.image)} alt={faces.alt} direction="right" />
        </div>
      </Section>
    </>
  );
}
