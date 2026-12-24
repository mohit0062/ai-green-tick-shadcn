import type { Metadata } from "next";
import { PostCard } from "@/components/blog/post-card";
import { Container, PageHero, Section } from "@/components/site";
import { publishedPosts } from "@/lib/server/posts";
import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/case-studies", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Case studies",
  description: "Customer stories from teams that use AI GreenTick.",
};

export default async function CaseStudiesPage() {
  const posts = await publishedPosts("case_study");
  return (
    <>
      <PageHero eyebrow="Case studies" title="Stories from our customers" className="pb-10 lg:pb-14" />
      <Section space="lg">
        <Container>
          {posts.length === 0 ? (
            <p className="m-0 text-center text-lg text-body">New case studies are coming soon.</p>
          ) : (
            <div className="grid gap-x-[30px] gap-y-14 md:grid-cols-2">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} base="/case-studies" />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
