import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/blog/post-body";
import { PostCard, postDate } from "@/components/blog/post-card";
import { Badge } from "@/components/ui/badge";
import { Container, PageHero, Section, SectionTitle } from "@/components/site";
import { JsonLd } from "@/components/analytics/json-ld";
import { siteUrl } from "@/lib/cms/analytics";
import { article, breadcrumbs } from "@/lib/cms/jsonld";
import { publicPost, publishedPosts } from "@/lib/server/posts";
import { plainText, readingMinutes } from "@/lib/server/posts-schema";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await publicPost("blog", (await params).slug);
  if (!post) return { title: "Blog", robots: { index: false } };
  const c = post.content;
  const description = c.seoDescription || c.excerpt || undefined;
  return {
    title: c.seoTitle || c.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    // A draft seen in preview must never be indexed.
    robots: post.isDraft ? { index: false, follow: false } : undefined,
    openGraph: { type: "article", title: c.seoTitle || c.title, description, ...(c.cover ? { images: [c.cover] } : {}), ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}) },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await publicPost("blog", (await params).slug);
  if (!post) notFound();
  const c = post.content;
  const more = (await publishedPosts("blog")).filter((p) => p.id !== post.id).slice(0, 2);
  const mins = readingMinutes(c.body);
  const site = siteUrl();
  const path = `/blog/${post.slug}`;
  return (
    <>
      {!post.isDraft && (
        <>
          <JsonLd
            data={article(site, { path, headline: c.seoTitle || c.title, description: c.seoDescription || (c.excerpt ? plainText(c.excerpt) : undefined), image: c.cover || undefined, author: c.author || undefined, published: post.publishedAt })}
          />
          <JsonLd data={breadcrumbs([{ name: "Home", url: site }, { name: "Blog", url: `${site}/blog` }, { name: c.title, url: `${site}${path}` }])} />
        </>
      )}
      <PageHero eyebrow={c.category || "Blog"} title={c.title} description={c.excerpt ? plainText(c.excerpt) : undefined} className="pb-10 lg:pb-14">
        <p className="m-0 flex flex-wrap items-center justify-center gap-x-3 text-sm text-subtle">
          {c.author && <span>by {c.author}</span>}
          {post.publishedAt && <time dateTime={post.publishedAt}>{postDate(post.publishedAt)}</time>}
          <span>{mins} min read</span>
          {post.isDraft && <Badge variant="outline">Draft preview</Badge>}
        </p>
      </PageHero>
      <Section space="none">
        <Container>
          <article className="mx-auto flex max-w-[780px] flex-col gap-10">
            {c.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.cover} alt={c.coverAlt} className="aspect-[1200/630] w-full rounded-2xl object-cover" />
            )}
            <PostBody blocks={c.body} />
            {c.tags.length > 0 && (
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Tags">
                {c.tags.map((t) => (
                  <li key={t}>
                    <Badge variant="eyebrow" className="normal-case">
                      {t}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/blog" className="text-brand underline underline-offset-4">
              Back to all posts
            </Link>
          </article>
        </Container>
      </Section>
      {more.length > 0 && (
        <Section space="lg">
          <Container>
            <SectionTitle className="mb-12 border-b border-line pb-8 lg:text-[40px]">More to read</SectionTitle>
            <div className="grid gap-x-[30px] gap-y-14 md:grid-cols-2">
              {more.map((p) => (
                <PostCard key={p.id} post={p} base="/blog" />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
