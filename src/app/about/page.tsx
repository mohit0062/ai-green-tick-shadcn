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

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/about", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "About Us",
  description:
    "Learn how AI GreenTick empowers modern businesses to turn WhatsApp into their highest-converting revenue and support channel.",
};

const STORY = [
  "Modern work has become unnecessarily complicated. Teams rely on too many disconnected tools: tasks in one platform, communication in another, files scattered across different spaces. Important information gets buried, workflows slow down, and productivity suffers. We believed work shouldn’t feel this fragmented.",
  "That belief led to the creation of AI GreenTick, a unified platform designed to bring projects, collaboration, automation, and insights together in one place. Instead of switching between multiple tools, teams can focus on what truly matters.",
  "As automation and human creativity converge, the best platforms don’t just manage work, they simplify it and help teams move faster.",
  "Our vision is a future where work feels seamless, collaboration feels natural, and productivity happens effortlessly.",
];

const team = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `/assets/img/team/img${String(from + i).padStart(2, "0")}.png`);

function FaceRow({ faces, direction }: { faces: string[]; direction: "left" | "right" }) {
  return (
    <Marquee direction={direction} speed={30}>
      {faces.map((src) => (
        <SiteImage key={src} src={src} alt="Team member" className="mr-5 size-[100px] rounded-xl object-cover" />
      ))}
    </Marquee>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AI GreenTick"
        title={
          <>
            AI Automation for Faster{" "}
            <video
              loop
              muted
              playsInline
              autoPlay
              poster="/assets/img/hero/title-video-img.png"
              className="inline-block h-[0.75em] w-[1.7em] rounded-full object-cover align-middle"
            >
              <source src="/assets/img/hero/hero-title-video.mp4" />
            </video>{" "}
            Business Operations
          </>
        }
        description="The intelligent infrastructure for modern, high-performance organizations."
      />

      <Section space="none">
        <Container className="flex flex-col gap-20">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-[30px]">
            {[1, 2, 3, 4].map((n) => (
              <SiteImage
                key={n}
                src={`/assets/img/about/ab-img0${n}.jpg`}
                alt="Life at AI GreenTick"
                className="aspect-[300/428] w-full rounded-2xl object-cover"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section space="lg">
        <Container className="flex flex-col items-center gap-10 text-center">
          <SectionHeading eyebrow="Our Mission" title="Enterprise Security & Scale" />
          <SiteImage src="/assets/img/about/mission-img.png" alt="Mountain summit" className="w-full max-w-[900px]" />
          <div className="flex max-w-[860px] flex-col gap-6 text-base leading-relaxed text-body sm:text-lg">
            {STORY.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Container>
      </Section>

      <Section space="lg" className="overflow-hidden">
        <SectionHeading title="The Faces Behind AI GreenTick" className="mb-12" />
        <div className="flex flex-col gap-5 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <FaceRow faces={team(1, 11)} direction="left" />
          <FaceRow faces={team(12, 23)} direction="right" />
        </div>
      </Section>
    </>
  );
}
