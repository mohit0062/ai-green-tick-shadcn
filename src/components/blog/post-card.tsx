import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { PublicPost } from "@/lib/server/posts";

export const postDate = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "");

/** Card for a post made in the admin. Same look as the BlogCard, but it copes with a post that has no picture. */
export function PostCard({ post, base }: { post: PublicPost; base: string }) {
  const c = post.content;
  const href = `${base}/${post.slug}`;
  const label = c.category || (post.type === "case_study" ? c.industry : "");
  return (
    <article className="group flex flex-col gap-5">
      <Link href={href} className="block overflow-hidden rounded-2xl bg-mint-soft" aria-label={c.title}>
        {c.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.cover} alt={c.coverAlt} loading="lazy" className="aspect-[633/400] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div aria-hidden className="aspect-[633/400] w-full" />
        )}
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-subtle">
        <div className="flex items-center gap-3">
          {label && (
            <Badge variant="eyebrow" className="normal-case">
              {label}
            </Badge>
          )}
          {c.author && <span>by {c.author}</span>}
        </div>
        {post.publishedAt && <time dateTime={post.publishedAt}>{postDate(post.publishedAt)}</time>}
      </div>
      <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading lg:text-[28px]">
        <Link href={href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px] hover:text-brand">
          {c.title}
        </Link>
      </h3>
      {(c.excerpt || c.results) && <p className="leading-relaxed text-body">{c.excerpt || c.results}</p>}
    </article>
  );
}
