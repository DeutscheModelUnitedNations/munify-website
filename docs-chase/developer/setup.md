---
sidebar_position: 1
title: Development Setup
description: Setting up your development environment for CHASE
---

# Development Setup

This guide will help you set up a local development environment for CHASE.

## Prerequisites

- **[Docker](https://www.docker.com/get-started/)** and Docker Compose
- **[Bun](https://bun.sh/)** (runtime and package manager)
- **[Node.js](https://nodejs.org/en/download/current)** 20.x or later

## Getting Started

```bash
git clone https://github.com/DeutscheModelUnitedNations/munify-chase.git
cd munify-chase
bun i
cp .env.example .env
bun run dev
```

`bun run dev` starts everything at once: the SvelteKit dev server, a PostgreSQL container, and a mock OIDC server. The app is available at `http://localhost:5173`.

## Key Commands

| Command | Purpose |
|---|---|
| `bun run dev` | Full stack: dev server + Docker containers |
| `bun run dev:server` | Dev server only (requires running containers) |
| `bun run dev:docker` | Docker containers only |
| `bun run check` | Svelte type check |
| `bun run typecheck` | TypeScript check |
| `bun run lint` | ESLint |
| `bun run format` | Prettier auto-format |
| `bun run test` | Vitest |
| `bun run db:seed:dev` | Seed database with test data from `dev.yaml` |
| `bun run db:nuke` | Full reset: tear down volume, recreate, migrate |
| `bun run db:studio` | Open Drizzle Studio GUI |

See `package.json` for the full list.

## Environment Variables

Key variables in `.env`:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `PUBLIC_OIDC_AUTHORITY` | OIDC discovery URL (`/.well-known/openid-configuration`) |
| `PUBLIC_OIDC_CLIENT_ID` | OAuth client ID |
| `OIDC_CLIENT_SECRET` | Client secret (for confidential clients) |

The mock OIDC server runs at `http://localhost:8080` in development — no external provider needed.

## Authentication in Development

The mock OIDC server (`ghcr.io/navikt/mock-oauth2-server`) is started automatically by `bun run dev:docker`. It accepts any username and password and issues tokens that CHASE trusts.

For testing with a real OIDC provider, point `PUBLIC_OIDC_AUTHORITY` at it and fill in the client credentials.

## GraphQL Client Regeneration

The urql typed client (`src/lib/api/rumbleClient/`) is generated at runtime by [Rumble](https://github.com/m1212e/rumble). After any schema changes:

1. Start the dev server (`bun run dev`)
2. Open `http://localhost:5173/api/graphql` in your browser — this triggers Rumble to write the updated files

Do not edit `src/lib/api/rumbleClient/` manually.

## Next Steps

- [Contributing Guide](./contributing) — workflow, commit conventions, PR rules
- [Native Client](./native-client) — building the Tauri desktop app
