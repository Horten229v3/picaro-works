# Build from repo root. Uses package-lock.json (fewer registry hits than bare npm install).

FROM node:20-bookworm-slim AS base
WORKDIR /app
RUN npm config set fetch-retries 5 \
  && npm config set fetch-retry-mintimeout 20000 \
  && npm config set fetch-retry-maxtimeout 120000

FROM base AS deps
COPY package.json package-lock.json .npmrc ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/storefront/package.json ./apps/storefront/
RUN npm ci || (sleep 45 && npm ci) || (sleep 90 && npm ci)

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json .npmrc turbo.json ./
COPY apps/storefront ./apps/storefront
COPY apps/backend/package.json ./apps/backend/package.json

ARG NEXT_PUBLIC_MEDUSA_BACKEND_URL
ARG NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_BASE_URL
ARG NEXT_PUBLIC_DEFAULT_REGION=at
ENV NEXT_PUBLIC_MEDUSA_BACKEND_URL=$NEXT_PUBLIC_MEDUSA_BACKEND_URL
ENV NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=$NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL
ENV NEXT_PUBLIC_DEFAULT_REGION=$NEXT_PUBLIC_DEFAULT_REGION

RUN npm run build --workspace=@dtc/storefront

FROM base AS runner
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json /app/package-lock.json /app/.npmrc ./
COPY --from=builder /app/apps/storefront ./apps/storefront
COPY --from=builder /app/apps/backend/package.json ./apps/backend/package.json
WORKDIR /app/apps/storefront
EXPOSE 3000
CMD ["sh", "-c", "npx next start -p ${PORT:-3000}"]
