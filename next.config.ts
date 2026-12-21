import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
