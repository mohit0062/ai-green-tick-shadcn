"use client";

/*
 * Last-resort error page. It replaces the whole page, so it brings its own <html> and styles
 * (no site CSS or fonts are loaded here). Colours are the Brand Kit: Sage Green #013c22, Aura Green #c4fa9f, Pearl White #fafafa.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#fafafa", color: "#020202", fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>
        <main style={{ maxWidth: 560, padding: 24, textAlign: "center" }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#059669" }}>Something went wrong</p>
          <h1 style={{ margin: "16px 0", fontSize: 36, lineHeight: 1.15, color: "#013c22" }}>The site did not load.</h1>
          <p style={{ margin: "0 0 28px", fontSize: 18, lineHeight: 1.5 }}>It is not your fault. Please try again in a moment.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ cursor: "pointer", border: 0, borderRadius: 999, padding: "12px 28px", fontSize: 16, fontWeight: 600, background: "#013c22", color: "#c4fa9f" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
