import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SiteImage } from "@/components/site";
import type { BlogPost } from "@/content/blog";
import { cn } from "@/lib/utils";

/** Post card used in blog lists and "related posts". */
export function BlogCard({ post, size = "lg" }: { post: BlogPost; size?: "lg" | "sm" }) {
  return (
    <article className="group flex flex-col gap-5">
      <Link href={post.href} className="block overflow-hidden rounded-2xl">
        <SiteImage
          src={post.image}
          alt={post.title}
          sizes={size === "lg" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className={cn("w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]", size === "lg" ? "aspect-[633/400]" : "aspect-[410/280]")}
        />
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-subtle">
        <div className="flex items-center gap-3">
          <Badge variant="eyebrow" className="normal-case">
            {post.category}
          </Badge>
          {post.author && <span>by {post.author}</span>}
        </div>
        {post.date && <time>{post.date}</time>}
      </div>
      <h3 className={cn("font-heading font-bold tracking-[-0.02em] text-heading", size === "lg" ? "text-2xl lg:text-[28px]" : "text-xl")}>
        <Link href={post.href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px] hover:text-brand">
          {post.title}
        </Link>
      </h3>
      {post.excerpt && size === "lg" && <p className="leading-relaxed text-body">{post.excerpt}</p>}
    </article>
  );
}
