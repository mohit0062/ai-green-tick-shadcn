import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// Local convenience: load .env.local when present. A real DATABASE_URL in the environment wins.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // `prisma generate` and `next build` do not connect, so a placeholder is fine there. Migrate commands need the real URL.
    url: process.env.DATABASE_URL ?? "postgresql://placeholder:placeholder@localhost:5432/placeholder",
  },
});
