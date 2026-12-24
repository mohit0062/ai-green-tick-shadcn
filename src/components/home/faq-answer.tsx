import Link from "next/link";
import type { ReactNode } from "react";
import { isSafeLink } from "@/lib/validate";

/**
 * Answer text of a Home FAQ item. Two markers, no HTML:
 *   **word**        -> <span>word</span> (the highlighted "Yes.")
 *   [label](/path)  -> a link (only a safe target; otherwise plain text)
 * Returns the same <p> the default answers had.
 */
export function faqAnswer(text: string): ReactNode {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<span key={m.index}>{m[1]}</span>);
    else if (isSafeLink(m[3])) out.push(<Link key={m.index} href={m[3]}>{m[2]}</Link>);
    else out.push(m[0]);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <p>{out}</p>;
}
