import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a check build use its own folder: NEXT_DIST_DIR=.next-check next build
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Next 16 blocks dev scripts from other origins. Without this, opening
  // http://127.0.0.1:3000 shows the page but React never starts (banner stays hidden).
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    // The E-commerce page moved from /whatsapp to /ecommerce; /ai-greentick was merged into it earlier.
    return [
      { source: "/whatsapp", destination: "/ecommerce", permanent: true },
      { source: "/ai-greentick", destination: "/ecommerce", permanent: true },
    ];
  },
  // Admin and its API: never cached, never framed, never indexed.
  async headers() {
    const secure = [
      { key: "Cache-Control", value: "no-store" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "same-origin" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'" },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
    ];
    return [
      { source: "/admin/:path*", headers: secure },
      { source: "/api/admin/:path*", headers: secure },
      { source: "/api/preview", headers: secure },
    ];
  },
  // Keep local data, secrets and uploads out of server output traces.
  outputFileTracingExcludes: {
    "/*": ["./data/**", "./.env*", "**/*.db", "**/*.db-*", "./backups/**", "./public/uploads/**"],
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
