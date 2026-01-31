# apps/web/Dockerfile

# ---------- Build stage ----------
FROM node:20-alpine AS build
WORKDIR /app

# Optional: switch to pnpm if you keep pnpm-lock.yaml
# Otherwise npm works fine
ARG CI=false

# Copy lock files first for better layer caching
COPY package.json package-lock.json* pnpm-lock.yaml* ./

# Install pkg manager & deps
# Prefer pnpm if lock exists, else npm
RUN corepack enable && corepack prepare pnpm@9.0.0 --activate || true
RUN if [ -f pnpm-lock.yaml ]; then pnpm install --frozen-lockfile; else npm ci; fi

# Copy rest of the app
COPY . .

# Set build-time API URL (optional; can be passed via --build-arg)
# For Vite, envs must start with VITE_ to be used in code.
ARG VITE_API_BASE_URL=https://api.dev.example.com
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# Production build
RUN if [ -f pnpm-lock.yaml ]; then pnpm run build; else npm run build; fi


# ---------- Nginx stage ----------
FROM nginx:1.27-alpine
# For healthcheck
RUN apk add --no-cache curl

# Copy static assets
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx config tuned for SPA + compression + caching + basic headers
COPY nginx.conf /etc/nginx/conf.d/default.conf

# (Optional) Runtime env injection assets (only if using Section 4)
# COPY docker-entrypoint.sh /docker-entrypoint.sh
# COPY env.template.js /usr/share/nginx/html/env.template.js
# RUN chmod +x /docker-entrypoint.sh

EXPOSE 80

# Healthcheck (returns 200 from /healthz)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD curl -fsS http://localhost/healthz || exit 1

# If NOT using runtime env injection:
CMD ["nginx", "-g", "daemon off;"]

# If using runtime env injection (Section 4), replace above CMD with:
# CMD ["/docker-entrypoint.sh"]