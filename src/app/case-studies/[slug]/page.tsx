import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/components/pages/case-details.legacy.css";
import { LegacyShell } from "@/components/legacy/legacy-shell";
import { PostBody } from "@/components/blog/post-body";
import { postDate } from "@/components/blog/post-card";
import { JsonLd } from "@/components/analytics/json-ld";
import { siteUrl } from "@/lib/cms/analytics";
import { breadcrumbs } from "@/lib/cms/jsonld";
import { publicPost, publishedPosts } from "@/lib/server/posts";
import { plainText } from "@/lib/server/posts-schema";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await publicPost("case_study", (await params).slug);
  if (!post) return { title: "Case study", robots: { index: false } };
  const c = post.content;
  const description = c.seoDescription || c.excerpt || c.results || undefined;
  return {
    title: c.seoTitle || c.title,
    description,
    alternates: { canonical: `/case-studies/${post.slug}` },
    robots: post.isDraft ? { index: false, follow: false } : undefined,
    openGraph: { type: "article", title: c.seoTitle || c.title, description, ...(c.cover ? { images: [c.cover] } : {}) },
  };
}

/** Same layout and classes as /case-details (original design), filled from the admin. Parts with no text are left out. */
export default async function CaseStudyPage({ params }: Props) {
  const post = await publicPost("case_study", (await params).slug);
  if (!post) notFound();
  const c = post.content;
  const more = (await publishedPosts("case_study")).filter((p) => p.id !== post.id).slice(0, 3);
  const facts = [
    c.industry && { title: "Industry", value: c.industry },
    c.results && { title: "Result", value: c.results },
    c.category && { title: "Topic", value: c.category },
    post.publishedAt && { title: "Published", value: postDate(post.publishedAt) },
  ].filter(Boolean) as { title: string; value: string }[];

  const site = siteUrl();
  return (
    <LegacyShell scope="gt-pg-case-details" frame={false}>
      <div>
        {!post.isDraft && (
          <JsonLd data={breadcrumbs([{ name: "Home", url: site }, { name: "Case Studies", url: `${site}/case-studies` }, { name: c.title, url: `${site}/case-studies/${post.slug}` }])} />
        )}
        <section className="breadcrumb case-breadcrumb pos-rel z-1 pb-65">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="breadcrumb--left_content">
                  <h2 className="title">{c.title}</h2>
                  {c.excerpt && <p className="details-content mb-15">{plainText(c.excerpt)}</p>}
                  {(c.clientName || c.author) && (
                    <div className="author ul_li">
                      <div className="holder">
                        {c.clientName && <h3 className="name">{c.clientName}</h3>}
                        {c.author && <p className="desig">By {c.author}</p>}
                        {post.isDraft && <p className="desig">Draft preview</p>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                {c.cover && (
                  <div className="breadcrumb--img">
                    <div className="img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.cover} alt={c.coverAlt} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="breadcrumb-shape">
            <div className="shape shape--1">
              <img src="/assets/img/shape/leftUp-shape01.png" alt="" />
            </div>
            <div className="shape shape--2">
              <img src="/assets/img/shape/rightUp-shape03.png" alt="" />
            </div>
            <div className="shape shape--3"></div>
          </div>
        </section>

        {facts.length > 0 && (
          <section className="about-case-study">
            <div className="about-case-study-wrap">
              <div className="container">
                <div className="about-case-study-inner">
                  {c.clientName && (
                    <div className="about-case-study-item">
                      <p className="xb-item--text">About The Client</p>
                      <p className="xb-item--content">{c.clientName}</p>
                    </div>
                  )}
                  {facts.map((f) => (
                    <div className="about-case-study-item" key={f.title}>
                      <ul className="xb-item--list list-unstyled">
                        <li className="xb-item--title">{f.title}</li>
                        <li>{f.value}</li>
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="case-study-details pt-110">
          <div className="container">
            <PostBody blocks={c.body} variant="story" />
          </div>
        </section>

        {more.length > 0 && (
          <section className="story pt-105 pb-120">
            <div className="container">
              <div className="sec-title mb-60">
                <h2 className="title">Explore More Case Studies</h2>
              </div>
              <div className="row mt-none-30">
                {more.map((p) => (
                  <div className="col-lg-4 col-md-6 col-sm-6 mt-30" key={p.id}>
                    <div className="fs-story-item cs-story-item">
                      {p.content.cover && (
                        <div className="xb-item--img">
                          <a className="img" href={`/case-studies/${p.slug}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={p.content.cover} alt={p.content.coverAlt} />
                          </a>
                        </div>
                      )}
                      <div className="xb-item--holder">
                        <h2 className="xb-item--title border-effect-2">
                          <a href={`/case-studies/${p.slug}`}>{p.content.title}</a>
                        </h2>
                        <a className="xb-item--btn" href={`/case-studies/${p.slug}`}>
                          Read the story
                          <div className="arrow">
                            <img src="/assets/img/icon/right-arrow01.svg" alt="" />
                            <img src="/assets/img/icon/right-arrow02.svg" alt="" />
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </LegacyShell>
  );
}
