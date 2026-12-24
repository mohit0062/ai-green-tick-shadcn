import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/blog-card";
import { FeaturedSlider } from "@/components/blog/featured-slider";
import { PostCard } from "@/components/blog/post-card";
import { Container, PageHero, Section, SectionTitle } from "@/components/site";
import { FEATURED_POSTS, LATEST_POSTS } from "@/content/blog";
import { publishedPosts } from "@/lib/server/posts";

import { seoFor } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return seoFor("/blog", DEFAULT_META);
}

const DEFAULT_META: Metadata = {
  title: "Blog",
  description: "News and insights on WhatsApp marketing, automation and SaaS growth from the AI GreenTick team.",
};

export default async function BlogPage() {
  // Posts written in the admin. With none published (or no database) this is [] and the page is exactly as before.
  const posts = await publishedPosts("blog");
  return (
    <>
      <PageHero eyebrow="Blog" title="News and insights for smarter decisions" className="pb-10 lg:pb-14" />
      {FEATURED_POSTS.length === 0 && LATEST_POSTS.length === 0 && posts.length === 0 ? (
        <Section space="lg">
          <Container>
            <p className="m-0 text-center text-lg text-body">New articles are coming soon.</p>
          </Container>
        </Section>
      ) : (
        <>
          {FEATURED_POSTS.length > 0 && (
            <Section space="none">
              <Container>
                <FeaturedSlider posts={FEATURED_POSTS} />
              </Container>
            </Section>
          )}
          <Section space="lg">
            <Container>
              <SectionTitle className="mb-12 border-b border-line pb-8 lg:text-[40px]">Latest blogs</SectionTitle>
              <div className="grid gap-x-[30px] gap-y-14 md:grid-cols-2">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} base="/blog" />
                ))}
                {LATEST_POSTS.map((post) => (
                  <BlogCard key={post.title} post={post} />
                ))}
              </div>
            </Container>
          </Section>
        </>
      )}
    </>
  );
}
