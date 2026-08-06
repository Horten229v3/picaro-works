# Backend image — built on GitHub Actions (repo root context).
# turbo prune keeps the install to @dtc/backend only (no Next.js).

FROM node:20-bookworm-slim AS pruner
WORKDIR /app
RUN npm install -g turbo@2
COPY . .
RUN turbo prune @dtc/backend --docker

FROM node:20-bookworm-slim AS deps
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/* \
  && npm config set fetch-retries 5 \
  && npm config set fetch-retry-mintimeout 20000 \
  && npm config set fetch-retry-maxtimeout 120000
COPY --from=pruner /app/out/json/ .
RUN npm ci

FROM node:20-bookworm-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=pruner /app/out/full/ .
RUN npm run build --workspace=@dtc/backend

FROM node:20-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=9000
# Medusa v2 needs TypeScript at runtime — keep full node_modules (no prune --omit=dev).
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/apps/backend ./apps/backend
WORKDIR /app/apps/backend
EXPOSE 9000
CMD ["npx", "medusa", "start"]
