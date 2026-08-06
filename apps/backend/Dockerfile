# Standalone backend image (context = apps/backend). Keep devDependencies —
# Medusa v2 loads TypeScript config/routes at runtime.

FROM node:20-bookworm-slim
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json ./
RUN npm install

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=9000
EXPOSE 9000

CMD ["npx", "medusa", "start"]
