# ──────────────────────────────────────────────────────────────────────────────
# Stage 1: deps
# ──────────────────────────────────────────────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app

# Copy only manifests for better caching
COPY package.json package-lock.json* ./

# Deterministic install
RUN npm ci

# ──────────────────────────────────────────────────────────────────────────────
# Stage 2: runtime
# ──────────────────────────────────────────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app

# Non-root user
RUN addgroup -S nodegrp && adduser -S nodeusr -G nodegrp

# Copy node_modules from deps and prune dev deps
COPY --from=deps /app/node_modules ./node_modules
RUN npm prune --omit=prod

# Copy source
COPY package.json ./
COPY src ./src

# Env defaults
ENV NODE_ENV=production
ENV API_PORT=8080
ENV CORS_ORIGIN=http://localhost:5173

EXPOSE 8080

# Healthcheck
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/health || exit 1

USER nodeusr

CMD ["node", "src/index.js"]