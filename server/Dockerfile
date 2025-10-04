FROM node:24-alpine AS base

# Builder
FROM base AS builder
WORKDIR /app

# Install deps
COPY package*.json ./
RUN npm ci

# Copy source and build TS -> JS
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Runner
FROM base AS runner
WORKDIR /app

# Only production deps
COPY package*.json ./
RUN npm ci --omit=dev

# Copy build code from builder
COPY --from=builder /app/dist ./dist

# Expose API port
EXPOSE 5050
ENV NODE_ENV=production
CMD ["node", "dist/index.js"]

