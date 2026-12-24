import { Fragment } from "react";
import Link from "next/link";
import { parseInline, type Block } from "@/lib/server/posts-schema";

/** Draws one line with its bold, italic and link marks as React elements. Nothing is ever written as raw HTML. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((p, i) => {
        if (p.kind === "b") return <strong key={i}>{p.text}</strong>;
        if (p.kind === "i") return <em key={i}>{p.text}</em>;
        if (p.kind === "a" && p.href) {
          const external = /^(https?:)?\/\//.test(p.href);
          return external ? (
            <a key={i} href={p.href} target="_blank" rel="noopener noreferrer nofollow" className="text-brand underline underline-offset-2">
              {p.text}
            </a>
          ) : (
            <Link key={i} href={p.href} className="text-brand underline underline-offset-2">
              {p.text}
            </Link>
          );
        }
        return <Fragment key={i}>{p.text}</Fragment>;
      })}
    </>
  );
}

/**
 * The body of a post. "article" is the blog look (site Tailwind tokens). "story" uses the class names of the
 * /case-details design (case-details.legacy.css), so a case study reads like that page.
 */
export function PostBody({ blocks, variant = "article" }: { blocks: Block[]; variant?: "article" | "story" }) {
  const story = variant === "story";
  return (
    <div className={story ? undefined : "flex flex-col gap-6 text-lg leading-relaxed text-body"}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return story ? (
              <h2 key={i} className="details-content-title mb-25 mt-50">
                {b.text}
              </h2>
            ) : (
              <h2 key={i} className="mt-6 font-heading text-3xl font-bold tracking-[-0.02em] text-heading">
                {b.text}
              </h2>
            );
          case "h3":
            return story ? (
              <h3 key={i} className="details-content-title mb-25 mt-30" style={{ fontSize: 24 }}>
                {b.text}
              </h3>
            ) : (
              <h3 key={i} className="mt-4 font-heading text-2xl font-bold tracking-[-0.02em] text-heading">
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className={story ? "details-content mb-30" : "m-0"}>
                <Inline text={b.text} />
              </p>
            );
          case "quote":
            return (
              <blockquote key={i} className={story ? "details-content mb-30" : "m-0 border-l-4 border-brand pl-5 text-xl text-heading italic"} style={story ? { borderLeft: "4px solid #013c22", paddingLeft: 20 } : undefined}>
                <Inline text={b.text} />
              </blockquote>
            );
          case "ul":
          case "ol": {
            const Tag = b.type;
            return (
              <Tag key={i} className={story ? "details-content mb-30" : "m-0 flex flex-col gap-2 pl-6"} style={{ listStyle: b.type === "ul" ? "disc" : "decimal", paddingLeft: 24 }}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "image":
            return (
              <figure key={i} className={story ? "mb-30" : "m-0"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.src} alt={b.alt} loading="lazy" className="h-auto w-full rounded-2xl" />
                {b.caption && <figcaption className={story ? "details-content" : "mt-2 text-center text-sm text-subtle"}>{b.caption}</figcaption>}
              </figure>
            );
        }
      })}
    </div>
  );
}
