import { signupHref } from "@/lib/cms/signup";
import "./cta-section.css";

type Cta = { label: string; href: string };

/** One closing CTA banner, used at the bottom of every page. */
export async function CtaSection({
  id = "get-started",
  eyebrow,
  title,
  paragraphs = [],
  primary = { label: "Start Free Trial", href: "https://ai-greentick-dashboard-one.vercel.app/signup" },
  secondary = { label: "Book a Demo", href: "/book-a-demo" },
  note,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  paragraphs?: string[];
  primary?: Cta;
  secondary?: Cta;
  note?: string;
}) {
  const primaryHref = await signupHref(primary.href);
  return (
    <section id={id} className="gt-cta">
      <div className="container mxw-1330">
        <div className="gt-cta__box">
          {eyebrow ? <span className="gt-cta__eyebrow">{eyebrow}</span> : null}
          <h2>{title}</h2>
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="gt-cta__actions">
            <a className="gt-cta__btn gt-cta__btn--solid" href={primaryHref}>
              {primary.label}
            </a>
            <a className="gt-cta__btn gt-cta__btn--ghost" href={secondary.href}>
              {secondary.label}
            </a>
          </div>
          {note ? <p className="gt-cta__note">{note}</p> : null}
        </div>
      </div>
    </section>
  );
}
