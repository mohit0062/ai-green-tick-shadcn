# syntax=docker/dockerfile:1
# AI GreenTick: site + admin. Multi-stage, Next.js standalone output, non-root user.
# Works on linux/amd64 and linux/arm64 (no native binary is pinned to one CPU).
#
#   docker build -t ais-app:dev .                 # the app (last stage, default)
#   docker build --target tools -t ais-tools:dev .  # migrations + admin:create (used by compose "migrate")

ARG NODE_VERSION=24

# ---- deps: all packages, from the lock file only
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# "postinstall" runs prisma generate, which needs the schema and config.
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN npm ci --no-audit --no-fund

# ---- builder: next build (standalone). No database is needed to build.
FROM deps AS builder
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_STANDALONE=1
# Public values are baked into the pages at build time. Pass them with --build-arg (compose does).
ARG NEXT_PUBLIC_SITE_URL=http://localhost
ARG NEXT_PUBLIC_WHATSAPP_NUMBER=
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_PUBLIC_WHATSAPP_NUMBER=${NEXT_PUBLIC_WHATSAPP_NUMBER}
COPY . .
RUN npm run build

# ---- tools: full packages + source. Runs "prisma migrate deploy" and "node scripts/admin-create.mjs".
FROM builder AS tools
ENV NODE_ENV=production
# pg_dump / pg_restore 17 for the "backup" service (scripts/backup-pg.mjs, backup-verify.mjs, restore-pg.mjs).
RUN apk add --no-cache postgresql17-client
USER node
CMD ["npx", "prisma", "migrate", "deploy"]

# ---- runner: the small image that serves the site
FROM node:${NODE_VERSION}-alpine AS runner
# postgresql17-client gives pg_dump / pg_restore for the admin's Backups page.
RUN apk add --no-cache postgresql17-client
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    ADMIN_DATA_DIR=/data \
    ADMIN_TRUST_PROXY=1 \
    REVALIDATE_ON_START=1
# Uploads and backups live in /data (a volume). The "node" user (uid 1000) owns it.
RUN mkdir -p /data && chown node:node /data
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
USER node
EXPOSE 3000
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health >/dev/null || exit 1
CMD ["node", "server.js"]
