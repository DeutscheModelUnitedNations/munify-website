---
title: Self-hosting DELEGATOR
description: How to run MUNify DELEGATOR on your own server: requirements, Docker Compose, environment variables, first start, updates and backups at a glance.
---

MUNify DELEGATOR is free software under the [GNU AGPL-3.0](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/LICENSE). You can run it for your own conference on your own server. This guide is for whoever does IT for your MUN.

DMUN e.V. runs [delegator.munify.cloud](https://delegator.munify.cloud) for its own conferences. If you would like to use DELEGATOR without maintaining a server yourself, write to [support@munify.cloud](mailto:support@munify.cloud).

## What you need

- **A server with Docker** and Docker Compose.
- **PostgreSQL.** Development uses version 17, and so does the example below. The database user must own the database: the migrations create the `pg_trgm` extension, among other things.
- **An S3-compatible bucket** (AWS S3, Cloudflare R2, Hetzner, Garage, RustFS, ...). Every uploaded file lives there. Browsers upload and download directly through presigned URLs, so the bucket must allow CORS: `GET` and `PUT`, with the `Content-Type` header, from your instance's address. The credentials need read, write, delete and list.
- **An OIDC provider.** DELEGATOR has no login of its own. We recommend [Logto](https://logto.io), but any OpenID Connect provider works.
- **An SMTP server** for the mails to participants and the team.
- **A reverse proxy with TLS and HTTP/2** (Caddy, Traefik or nginx, for example). Live views run as server-sent events, one connection per query. Over HTTP/1.1 browsers allow only six of those per host, so the proxy must speak HTTP/2 to the browser.
- **Optionally Redis.** Without Redis, live updates only work within one process. As soon as you run more than one instance, you need it. The jobs also announce their changes through Redis, which is why the example includes it.

### Setting up the OIDC provider

Using Logto as an example:

1. Create an application of type "Traditional Web".
2. Set the redirect URI to `https://delegator.example.org/auth/login-callback` and the post sign-out redirect URI to `https://delegator.example.org/auth/logout-callback`.
3. The app ID becomes `PUBLIC_OIDC_CLIENT_ID`, the app secret `OIDC_CLIENT_SECRET`.
4. Create a role for system admins, for example `admin`, and assign it to the people who will manage DELEGATOR.

DELEGATOR reads roles from the claim named by `OIDC_ROLE_CLAIM`: first in the access token, then in the ID token, then from userinfo. Without `OIDC_ROLE_CLAIM` nobody has a system role. With Logto the claim is `roles` (request the `roles` scope, or use the JWT customizer from [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/.env.example)). Other providers often use `groups`, Keycloak uses `realm_access.roles`.

`OIDC_ROLE_MAP` decides which role or group names grant the `admin` system role, for example `{"admin":["delegator-admins"]}`. Without an entry, only a name that is exactly `admin` grants it.

## Docker Compose

The images are on GitHub and Docker Hub:

| Image | GitHub Container Registry                                  | Docker Hub                                  |
| ----- | ---------------------------------------------------------- | ------------------------------------------- |
| App   | `ghcr.io/deutschemodelunitednations/munify-delegator`      | `deutschemodelunitednations/delegator`      |
| Jobs  | `ghcr.io/deutschemodelunitednations/munify-delegator-jobs` | `deutschemodelunitednations/delegator-jobs` |

Every release is tagged `x.y.z`, `x.y` and `x`. Pin a version (the current one is listed under [Releases](https://github.com/DeutscheModelUnitedNations/munify-delegator/releases)) and always use the same one for app and jobs.

In a directory such as `/opt/delegator`, create a `.env` file. App and jobs both read it:

```bash
# Your address, as participants open it
APP_URL=https://delegator.example.org

DATABASE_URL=postgres://delegator:change-me@postgres:5432/delegator
REDIS_URL=redis://redis:6379

# Long and random, e.g. openssl rand -base64 32
CERTIFICATE_SECRET=change-me

# OIDC (Logto as an example)
PUBLIC_OIDC_AUTHORITY=https://auth.example.org/oidc/.well-known/openid-configuration
PUBLIC_OIDC_CLIENT_ID=change-me
OIDC_CLIENT_SECRET=change-me
OIDC_SCOPES="openid profile offline_access email phone identity roles custom_data"
OIDC_ROLE_CLAIM=roles
# Only needed if the role at the provider is not called exactly "admin"
# OIDC_ROLE_MAP={"admin":["delegator-admins"]}

# S3 bucket
S3_ENDPOINT=https://s3.example.org/delegator
S3_ACCESS_KEY_ID=change-me
S3_SECRET_ACCESS_KEY=change-me
# S3_REGION=us-east-1

# SMTP
SMTP_HOST=smtp.example.org
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=change-me
SMTP_PASSWORD=change-me
SMTP_FROM_ADDRESS=delegator@example.org
SMTP_FROM_NAME=MUN Example DELEGATOR
PUBLIC_SUPPORT_EMAIL=support@example.org

# Behind the reverse proxy: which headers carry protocol and host
PROTOCOL_HEADER=x-forwarded-proto
HOST_HEADER=x-forwarded-host
```

Next to it, the `docker-compose.yml`:

```yaml
services:
  postgres:
    image: postgres:17
    restart: unless-stopped
    environment:
      POSTGRES_USER: delegator
      POSTGRES_PASSWORD: change-me # as in DATABASE_URL
      POSTGRES_DB: delegator
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U delegator -d delegator']
      interval: 10s
      retries: 5
    volumes:
      - postgres-data:/var/lib/postgresql/data

  redis:
    image: redis:8-alpine
    restart: unless-stopped

  delegator:
    # Pick your version, keep app and jobs the same
    image: ghcr.io/deutschemodelunitednations/munify-delegator:2.15
    restart: unless-stopped
    env_file: .env
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
    # Local only, the reverse proxy forwards to port 3000
    ports:
      - 127.0.0.1:3000:3000

  jobs:
    image: ghcr.io/deutschemodelunitednations/munify-delegator-jobs:2.15
    restart: unless-stopped
    env_file: .env
    depends_on:
      postgres:
        condition: service_healthy

volumes:
  postgres-data:
```

The app image comes with its own health check (`GET /api/health` on port 3000). The jobs container just waits and runs commands when you call them.

### Jobs

Background work does not run inside the app but as single commands in the jobs container. Run them regularly, for example from cron on the server:

```bash
docker compose exec -T jobs delegator-jobs <command>
```

| Command              | What it does                                                                                                                                                       | How often         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `send-emails`        | Sends the automatic mails that are due (reminders included), scheduled announcements and team notifications. Needs `APP_URL` and SMTP.                             | every few minutes |
| `refresh-statistics` | Refreshes the figures on the statistics page.                                                                                                                      | every few minutes |
| `file-cleanup`       | Deletes files in the bucket that nothing uses any more (by default older than 24 hours).                                                                           | daily             |
| `invitation-cleanup` | Deletes team invitations that expired 30 days ago.                                                                                                                 | daily             |
| `mail-sync`          | Only with Listmonk: syncs people with the lists (`LISTMONK_API_URL`, `LISTMONK_API_USER`, `LISTMONK_API_KEY`).                                                     | every 15 minutes  |
| `bank-payment-sync`  | Only with BuchhaltungsButler: matches bank transfers to payments (`BUCHHALTUNGSBUTLER_API_CLIENT`, `BUCHHALTUNGSBUTLER_API_SECRET`, `BUCHHALTUNGSBUTLER_API_KEY`). | daily             |

Without `send-emails` no mail goes out automatically, not even reminders. The team can then only send mails by hand. The cleanup commands accept `--dry-run` to only count.

A matching crontab:

```bash
*/5 * * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs send-emails
*/5 * * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs refresh-statistics
30 3 * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs file-cleanup
45 3 * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs invitation-cleanup
```

### Reverse proxy

Forward your domain with TLS to `127.0.0.1:3000`, speak HTTP/2 to the browser and pass on `X-Forwarded-Proto` and `X-Forwarded-Host`. DELEGATOR builds its own address from them, for the CSRF check and the sign-in redirect URL. The image accepts requests of up to 64 MB (`BODY_SIZE_LIMIT=64M`), so your proxy should allow uploads of at least a similar size.

## Variables

Every variable is described in [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/src/env.ts) and [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/.env.example). If a required variable is missing or a value is invalid, the app does not start and reports every problem at once.

### Required

| Variable                                   | Meaning                                                                                                                                       |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                             | Postgres connection, `postgres://user:password@host:5432/database`                                                                            |
| `CERTIFICATE_SECRET`                       | Key for signed codes, certificates and calendar links, also encrypts stored tokens (Slack, webhooks). Do not change it later.                 |
| `PUBLIC_OIDC_AUTHORITY`                    | The OIDC provider's discovery URL (usually ends in `/.well-known/openid-configuration`)                                                       |
| `PUBLIC_OIDC_CLIENT_ID`                    | The application's client ID at the provider                                                                                                   |
| `OIDC_SCOPES`                              | Requested scopes, at least `openid`. `offline_access` provides refresh tokens.                                                                |
| `S3_ENDPOINT`                              | The bucket's URL, path style (`https://s3.example.org/bucket`) or virtual-hosted style (`https://bucket.s3.example.org`)                      |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Credentials for the bucket                                                                                                                    |
| `NODE_ENV`                                 | Already set to `production` in the image                                                                                                      |
| `APP_URL`                                  | Required in the jobs container (`send-emails`): the public address links in mails point to. Not an internal one like `http://delegator:3000`. |

### Important but optional

| Variable                          | Default                | Meaning                                                                                                        |
| --------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| `OIDC_CLIENT_SECRET`              |                        | Client secret, for confidential clients such as Logto "Traditional Web"                                        |
| `OIDC_ROLE_CLAIM`                 |                        | Claim holding the roles (`roles`, `groups`, `realm_access.roles`, ...). Without it there are no system admins. |
| `OIDC_ROLE_MAP`                   |                        | JSON: which names grant which system role, e.g. `{"admin":["delegator-admins"]}`                               |
| `PROTOCOL_HEADER`, `HOST_HEADER`  |                        | Behind a proxy: `x-forwarded-proto` and `x-forwarded-host`                                                     |
| `S3_PUBLIC_ENDPOINT`              | `S3_ENDPOINT`          | Bucket URL for browsers, if the app reaches the storage differently inside your network                        |
| `S3_REGION`                       | `us-east-1`            | Region requests are signed for                                                                                 |
| `REDIS_URL`                       |                        | Redis for live updates across instances and from the jobs                                                      |
| `SMTP_HOST`                       | `localhost`            | SMTP server                                                                                                    |
| `SMTP_PORT`                       | `1025`                 | SMTP port                                                                                                      |
| `SMTP_SECURE`                     | `false`                | `true` for an encrypted connection                                                                             |
| `SMTP_USER`, `SMTP_PASSWORD`      |                        | SMTP login                                                                                                     |
| `SMTP_FROM_ADDRESS`               | `noreply@munify.cloud` | Sender address, change it                                                                                      |
| `SMTP_FROM_NAME`                  | `MUNify Delegator`     | Sender name                                                                                                    |
| `PUBLIC_SUPPORT_EMAIL`            | `support@dmun.de`      | Support address on error pages, change it                                                                      |
| `PUBLIC_DEFAULT_LOCALE`           | `de`                   | Default language, `de` or `en`                                                                                 |
| `DATABASE_POOL_SIZE`              | `20`                   | Connections per instance. All instances and jobs together must stay below Postgres' `max_connections`.         |
| `PORT`                            | `3000`                 | Port inside the container                                                                                      |
| `BODY_SIZE_LIMIT`                 | `64M` in the image     | Largest request accepted                                                                                       |
| `PRIVACY_POLICY_URL`              |                        | Your privacy policy, linked from the report of a personal data export                                          |
| `LOG_LEVEL`                       | `warn`                 | `debug`, `info`, `warn`, `error` or `silent`                                                                   |
| `SENTRY_DSN`, `PUBLIC_SENTRY_DSN` |                        | Error tracking with Sentry or Bugsink                                                                          |
| `OTEL_ENDPOINT_URL`               |                        | OpenTelemetry tracing, the full `.../v1/traces` URL                                                            |

## First start

```bash
docker compose up -d && docker compose logs -f delegator
```

On start, the app container first runs the database migrations and then starts the server. On an empty database this creates every table. If the OIDC provider cannot be reached yet, the app retries a few times while starting.

Then open your address and sign in. On your first login DELEGATOR creates your account and asks for any missing profile details.

Whoever has a role or group at the provider that `OIDC_ROLE_CLAIM` and `OIDC_ROLE_MAP` map to `admin` is a system admin. The role travels in the token, so sign in again after assigning it. As a system admin you see the button to create a conference on the conference overview. The rest of the administration is in the account menu. Everything else, from the team to registration, is explained in the [manual](https://delegator.munify.cloud/docs).

## Updating

1. Set the new version for app and jobs in `docker-compose.yml`.
2. Pull the images and restart:

```bash
docker compose pull
docker compose up -d
```

Migrations run automatically on start. Back up the database first. Before larger jumps, read the [release notes](https://github.com/DeutscheModelUnitedNations/munify-delegator/releases).

## Backups

Back up both regularly:

- **The database**, for example with

  ```bash
  docker compose exec -T postgres pg_dump -U delegator -Fc delegator > delegator-$(date +%F).dump
  ```

- **The bucket** with every uploaded file, using your storage provider's tools or an S3 sync tool.

Also keep your `.env` somewhere safe. Without the same `CERTIFICATE_SECRET`, issued codes, certificates and calendar links stop working, and stored Slack tokens have to be entered again.

## Links

- [Repository on GitHub](https://github.com/DeutscheModelUnitedNations/munify-delegator)
- [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/.env.example) with every variable and the Logto instructions
- [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/src/env.ts), where every variable is validated
- [In-app manual](https://delegator.munify.cloud/docs)
- Rather not host it yourself? Write to [support@munify.cloud](mailto:support@munify.cloud).
