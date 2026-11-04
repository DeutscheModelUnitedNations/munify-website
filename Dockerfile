# Build stage
FROM oven/bun:1-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json bun.lock ./

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source files
COPY . .

# Build static site
RUN bun run build

# Production stage
FROM nginx:alpine

# Copy built files to nginx
COPY --from=builder /app/build /usr/share/nginx/html

# Copy custom nginx config for SPA routing
COPY <<EOF /etc/nginx/conf.d/default.conf
# The user manuals moved into the apps. CHASE kept its pages' paths (and picks the reader's
# language itself). DELEGATOR's were rewritten, so its old pages go to the closest new one,
# German at /docs, English at /en/docs.
map \$uri \$delegator_manual {
    ~^/de/  https://delegator.munify.cloud/docs;
    default https://delegator.munify.cloud/en/docs;
}
map \$uri \$delegator_manual_page {
    ~/user-manual/participant/registration       "user-manual/participant/registration";
    ~/user-manual/participant/application-status "user-manual/participant/dashboard";
    ~/user-manual/supervisor                     "user-manual/participant/dashboard#supervisors";
    ~/user-manual/reviewer                       "user-manual/team/assignment#sighting";
    ~/user-manual/participant-care               "user-manual/team/assignment";
    ~/user-manual/admin                          "user-manual/team/configuration";
    default                                      "user-manual/introduction";
}

server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # The user manuals moved into the apps (see the maps above)
    location ~ ^/(?:de/)?chase/(user-manual(?:/.*)?|faq)/?\$ {
        return 301 https://chase.munify.cloud/docs/\$1;
    }
    location ~ ^/(?:de/)?delegator/user-manual(?:/|\$) {
        return 301 \$delegator_manual/\$delegator_manual_page;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
}
EOF

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
