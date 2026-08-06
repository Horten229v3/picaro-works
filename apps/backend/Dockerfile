# Medusa backend — keep full node_modules (incl. TypeScript) at runtime.
# See Railway notes: Medusa v2 loads .ts routes/config in production.

FROM node:20-bookworm-slim AS base
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

FROM base AS deps
COPY package.json package-lock.json .npmrc ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/storefront/package.json ./apps/storefront/
RUN npm ci

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json .npmrc turbo.json ./
COPY apps/backend ./apps/backend
COPY apps/storefront/package.json ./apps/storefront/package.json
RUN npm run build --workspace=@dtc/backend

FROM base AS runner
ENV NODE_ENV=production
ENV PORT=9000
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json /app/package-lock.json /app/.npmrc ./
COPY --from=builder /app/apps/backend ./apps/backend
COPY --from=builder /app/apps/storefront/package.json ./apps/storefront/package.json
WORKDIR /app/apps/backend
EXPOSE 9000
CMD ["npx", "medusa", "start"]
