"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { When } from "./when";

type Row = { key: string; label: string; page: string; hasDraft: boolean; published: boolean; publishedAt: string | null };

export function ContentList({ rows }: { rows: Row[] }) {
  const [q, setQ] = useState("");
  const [onlyDrafts, setOnlyDrafts] = useState(false);
  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    const m = new Map<string, Row[]>();
    for (const r of rows) {
      if (onlyDrafts && !r.hasDraft) continue;
      if (term && !`${r.page} ${r.label}`.toLowerCase().includes(term)) continue;
      m.set(r.page, [...(m.get(r.page) ?? []), r]);
    }
    return [...m.entries()];
  }, [rows, q, onlyDrafts]);
  const drafts = rows.filter((r) => r.hasDraft).length;

  return (
    <>
      <div className="adm-search" role="search">
        <label htmlFor="content-q" className="adm-sr">
          Find a page or section
        </label>
        <input id="content-q" type="search" placeholder="Find a page or section" value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="button" className={`adm-pill`} aria-pressed={onlyDrafts} aria-current={onlyDrafts ? "true" : undefined} onClick={() => setOnlyDrafts(!onlyDrafts)} style={{ background: onlyDrafts ? "var(--adm-lime)" : "#fff", color: onlyDrafts ? "var(--adm-green)" : "var(--adm-text)", minHeight: 36 }}>
          Drafts only ({drafts})
        </button>
      </div>
      {groups.length === 0 && (
        <div className="adm-empty">
          <strong>{rows.length ? "Nothing matches." : "No sections can be edited yet."}</strong>
          <p>{rows.length ? "Try a shorter word, or clear the search." : "Sections appear here as soon as the site registers them."}</p>
          {rows.length > 0 && (
            <div className="adm-row">
              <button
                className="sec"
                onClick={() => {
                  setQ("");
                  setOnlyDrafts(false);
                }}
              >
                Clear the search
              </button>
            </div>
          )}
        </div>
      )}
      {groups.map(([page, items]) => (
        <section key={page} aria-label={page}>
          <h2 className="adm-group-title">{page}</h2>
          <div className="adm-list">
            {items.map((r, i) => (
              <div className="adm-li" key={r.key} style={i === 0 ? { borderTop: 0 } : undefined}>
                <div className="adm-li-main">
                  <Link href={`/admin/content/${r.key}`}>{r.label}</Link>
                  <small>{r.published ? <>Published <When iso={r.publishedAt} /></> : "Showing the built-in text"}</small>
                </div>
                <div className="adm-li-side">
                  {r.hasDraft ? <span className="adm-badge warn">Draft</span> : r.published ? <span className="adm-badge">Live</span> : <span className="adm-badge gray">Built-in</span>}
                  <Link className="adm-btn sec" href={`/admin/content/${r.key}`}>
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
