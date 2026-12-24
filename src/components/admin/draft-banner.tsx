import { currentSession, csrfFor } from "@/lib/server/auth";
import { isDraftView } from "@/lib/cms/get-section";

/** Shown on public pages while preview (draft mode) is on. Renders nothing otherwise. */
export async function DraftBanner() {
  if (!(await isDraftView())) return null;
  const s = await currentSession();
  if (!s) return null;
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 2147483000, background: "#013c22", color: "#fff", padding: "10px 16px", display: "flex", gap: 12, alignItems: "center", justifyContent: "center", fontSize: 14, fontFamily: "var(--font-inter), sans-serif" }}>
      <strong>Preview mode</strong>
      <span>You are seeing unpublished drafts. Visitors do not.</span>
      <form method="post" action="/api/preview" style={{ margin: 0 }}>
        <input type="hidden" name="action" value="exit" />
        <input type="hidden" name="_csrf" value={csrfFor(s)} />
        <button type="submit" style={{ background: "#c4fa9f", color: "#013c22", border: 0, borderRadius: 6, padding: "6px 12px", fontWeight: 600, cursor: "pointer" }}>Exit preview</button>
      </form>
    </div>
  );
}
