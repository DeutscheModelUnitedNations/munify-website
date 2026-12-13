---
title: Self-hosting CHASE
description: How to run MUNify CHASE yourself with Docker Compose and Postgres, OIDC login, environment variables, a WebSocket-ready reverse proxy, updates and backups.
---

Hosting CHASE yourself is optional. The instance at [chase.munify.cloud](https://chase.munify.cloud) is open to other MUN conferences as well. Write to [support@munify.cloud](mailto:support@munify.cloud) and DMUN will find a setup that works for you. This guide is for IT people who want to run their own instance anyway.

CHASE is free software under the [GNU AGPL-3.0](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/LICENSE). If you change the code and offer it to others over the network, you have to make your changed source available to them.

## What you need

- **A server with Docker and Docker Compose.** CHASE ships as a container image that listens on port 3000.
- **PostgreSQL.** The compose example below starts one for you. Postgres holds all of CHASE's data, including the collaborative resolution texts.
- **An OpenID Connect provider.** CHASE has no login of its own. [Logto](https://logto.io/) is what DMUN uses, but any OIDC provider works (the repository also names Zitadel and pocket-id). Register CHASE as an application with these redirect URIs:
  - sign-in: `https://chase.example.org/auth/login-callback`
  - sign-out: `https://chase.example.org/auth/logout-callback`

  In Logto, create a "Traditional Web" application. Its App ID becomes `PUBLIC_OIDC_CLIENT_ID`, its App Secret `OIDC_CLIENT_SECRET`.

- **A reverse proxy with TLS** (Caddy, Traefik, nginx, ...) in front of the container. It has to pass WebSocket upgrades: live updates use `/api/graphql` and collaborative resolution editing uses paths under `/api/docs`.
- **Redis (optional).** Only needed if you run more than one CHASE container. With `REDIS_URL` set, GraphQL subscriptions and the collaborative editing sync go through Redis. Without it, run exactly one instance.

## Docker Compose

Images are published to the GitHub Container Registry and Docker Hub:

- `ghcr.io/deutschemodelunitednations/munify-chase`
- `deutschemodelunitednations/chase`

Every release is tagged with its full version (`3.2.6`), the minor version (`3.2`) and the major version (`3`). `latest` points at the newest release. Pin a version so updates only happen when you decide. The current version is on the [releases page](https://github.com/DeutscheModelUnitedNations/munify-chase/releases).

Save this as `docker-compose.yml` and replace every `change-me` and every `example.org`:

```yaml
services:
  postgres:
    image: postgres:18
    restart: unless-stopped
    environment:
      POSTGRES_USER: chase
      POSTGRES_PASSWORD: change-me # long random password
      POSTGRES_DB: chase
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -d chase -U chase']
      interval: 30s
      timeout: 5s
      retries: 5
      start_period: 20s
    volumes:
      # Postgres 18 keeps its data below /var/lib/postgresql
      - chase-db:/var/lib/postgresql

  chase:
    image: ghcr.io/deutschemodelunitednations/munify-chase:3.2.6 # pin a version
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      # only reachable from the host, the reverse proxy forwards to it
      - 127.0.0.1:3000:3000
    environment:
      # same password as above (URL-encode special characters)
      DATABASE_URL: postgres://chase:change-me@postgres:5432/chase

      # public address of this instance, used to authenticate WebSocket connections
      ORIGIN: https://chase.example.org

      # OIDC: the full discovery URL, the client ID and the secret
      PUBLIC_OIDC_AUTHORITY: https://auth.example.org/oidc/.well-known/openid-configuration
      PUBLIC_OIDC_CLIENT_ID: change-me
      OIDC_CLIENT_SECRET: change-me

      # who becomes global admin (comma-separated, no spaces)
      ADMIN_EMAIL_WHITELIST: it@example.org
      # ADMIN_DOMAIN_WHITELIST: example.org

      # roles from the identity provider (Logto: "roles", needs a custom JWT claim)
      # OIDC_ROLE_CLAIM: roles

      # shown on the landing page, defaults to DMUN's address
      PUBLIC_CONTACT_EMAIL: it@example.org

      # only with several CHASE containers
      # REDIS_URL: redis://redis:6379

volumes:
  chase-db:
```

With Caddy, which passes WebSocket upgrades on its own, the proxy is two lines:

```text
chase.example.org {
	reverse_proxy 127.0.0.1:3000
}
```

With nginx, forward the `Upgrade` and `Connection` headers and the original `Host` header.

## Environment variables

Every variable is declared and validated in [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/src/env.ts). The app refuses to start when a required one is missing or a value is invalid. [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/.env.example) explains them with examples.

### Required

| Variable                | Meaning                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| `DATABASE_URL`          | Postgres connection string, e.g. `postgres://chase:change-me@postgres:5432/chase`        |
| `PUBLIC_OIDC_AUTHORITY` | Full OIDC discovery URL ending in `/.well-known/openid-configuration`                    |
| `PUBLIC_OIDC_CLIENT_ID` | Client ID of the application at your OIDC provider                                       |
| `OIDC_CLIENT_SECRET`    | Client secret. Optional in the code, but needed for confidential clients such as Logto's |

### Important optional ones

| Variable                                        | Default                                                               | Meaning                                                                                                            |
| ----------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `ADMIN_EMAIL_WHITELIST`                         | empty                                                                 | Comma-separated email addresses that are global admins                                                             |
| `ADMIN_DOMAIN_WHITELIST`                        | empty                                                                 | Comma-separated email domains whose users are global admins                                                        |
| `OIDC_ROLE_CLAIM`                               | unset                                                                 | Claim holding the user's roles (`roles` for Logto). A role named `admin` makes someone global admin                |
| `OIDC_SCOPES`                                   | `openid profile offline_access email phone identity role custom_data` | Scopes requested at sign-in. The default is made for Logto, adjust it to the scopes your provider offers           |
| `ORIGIN`                                        | unset                                                                 | Public origin, e.g. `https://chase.example.org`. Only used to authenticate WebSocket connections                   |
| `PROTOCOL_HEADER`, `HOST_HEADER`, `PORT_HEADER` | unset                                                                 | Forwarded headers to trust, e.g. `x-forwarded-proto`. Without them the origin is `https://` plus the `Host` header |
| `REDIS_URL`                                     | unset                                                                 | Redis for several instances                                                                                        |
| `PUBLIC_DEFAULT_LOCALE`                         | `de`                                                                  | Language for users whose OIDC profile names none                                                                   |
| `PUBLIC_CONTACT_EMAIL`                          | `vorstand@dmun.de`                                                    | Contact address on the landing page. Set your own                                                                  |
| `SIGNED_CODE_SECRET`                            | unset                                                                 | At least 32 characters (e.g. `openssl rand -base64 48`). Without it this instance prints no NSA cards              |
| `LOG_LEVEL`                                     | `warn`                                                                | `debug`, `info`, `warn`, `error` or `silent`                                                                       |
| `OTEL_ENDPOINT_URL`                             | unset                                                                 | OTLP/HTTP trace endpoint, the full `.../v1/traces` URL. Unset, tracing is off                                      |
| `AI_PROVIDERS`                                  | unset                                                                 | JSON list of server-side AI models for amendment analysis. Without it chairs only get in-browser AI                |
| `GITHUB_TOKEN`                                  | unset                                                                 | Token without scopes for the desktop app download links on the landing page (raises GitHub's rate limit)           |

The link to a MUNify DELEGATOR (`LINK_REMOTE_URL`, `LINK_REMOTE_RESOURCE`, `LINK_RESOURCE`, `OIDC_M2M_CLIENT_ID`, `OIDC_M2M_CLIENT_SECRET`) and the remaining tracing variables are described in `.env.example`.

## First start

```bash
docker compose up -d
docker compose logs -f chase
```

- **Migrations run by themselves.** On every start the container runs `drizzle-kit migrate` before the server, so a new database gets its tables and an update gets its changes. There is no separate migration step.
- **First login.** Open `https://chase.example.org` and sign in through your OIDC provider.
- **Becoming global admin.** Someone is a global admin if their email address is in `ADMIN_EMAIL_WHITELIST`, its domain is in `ADMIN_DOMAIN_WHITELIST`, or, with `OIDC_ROLE_CLAIM` set, their token carries the role `admin`. The email comparison is exact, so write the address as the provider sends it and leave no spaces after the commas. Global admins create and delete conferences and can configure every conference. Everyone else gets their rights per conference, assigned by the conference admins in the app.

## Creating a conference and importing from DELEGATOR

Global admins find **Create Conference** and **Import from DELEGATOR file** at the bottom of the launcher. The wizard either starts empty or takes a JSON file, such as the "CHASE Seed Data" export from the downloads page of a DELEGATOR conference team. Anyone can fill in the wizard and download the result as JSON, but only global admins can create the conference from it. The JSON schema of the import file is served by every instance at `/api/schemas/import`.

Instead of moving files, CHASE can also be linked to one DELEGATOR instance that signs people in at the same OIDC provider. Conferences then arrive by themselves and the file import is switched off. Setup is in `.env.example` under "DEPLOYMENT".

Step-by-step instructions for the wizard are in the [manual](https://chase.munify.cloud/docs).

## Updating

1. Look at the [release notes](https://github.com/DeutscheModelUnitedNations/munify-chase/releases) and set the new version in `docker-compose.yml`.
2. Back up the database (see below).
3. Pull and restart:

```bash
docker compose pull chase
docker compose up -d chase
```

The new container applies its migrations on start. Avoid updating in the middle of a conference.

## Backups

Everything CHASE keeps is in Postgres. A regular dump is enough:

```bash
docker compose exec -T postgres pg_dump -U chase -d chase -Fc > chase-$(date +%F).dump
```

To restore, stop CHASE first (`docker compose stop chase`), then:

```bash
docker compose exec -T postgres pg_restore -U chase -d chase --clean --if-exists < chase-2026-01-01.dump
```

Keep the dumps off the server and test a restore now and then.

## Desktop app

Besides the web app there is a desktop app for macOS, Windows and Linux, built from the `native-client` branch. The installers are attached to every [GitHub release](https://github.com/DeutscheModelUnitedNations/munify-chase/releases/latest).

## Links

- Repository: [github.com/DeutscheModelUnitedNations/munify-chase](https://github.com/DeutscheModelUnitedNations/munify-chase)
- All variables: [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/.env.example) and [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/src/env.ts)
- Manual for admins, chairs and delegates: [chase.munify.cloud/docs](https://chase.munify.cloud/docs)
- License: [AGPL-3.0](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/LICENSE)
