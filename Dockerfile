# munify.cloud: a static site, built with Bun and served by nginx.

FROM oven/bun:1-alpine AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build && bun scripts/nginxRedirects.ts /app/redirects.conf

FROM nginx:alpine
COPY nginx/site.conf /etc/nginx/conf.d/default.conf
COPY nginx/headers.conf /etc/nginx/snippets/headers.conf
COPY --from=builder /app/redirects.conf /etc/nginx/conf.d/00-redirects.conf
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q --spider http://127.0.0.1/ || exit 1
