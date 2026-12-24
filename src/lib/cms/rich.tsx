import { Fragment, type ReactNode } from "react";

/**
 * Rich text marker format (no HTML, ever):
 *   **bold**        -> <strong>
 *   [[green text]]  -> <span class="text-brand">
 *   new line        -> <br />
 * Output is plain React nodes, so stored text can never inject markup or scripts.
 */
export function renderRich(input: string): ReactNode {
  const lines = input.split("\n");
  return lines.map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {tokens(line)}
    </Fragment>
  ));
}

function tokens(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[\[(.+?)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    out.push(m[1] !== undefined ? <strong key={m.index}>{m[1]}</strong> : <span key={m.index} className="text-brand">{m[2]}</span>);
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}
