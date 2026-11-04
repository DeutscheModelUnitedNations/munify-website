---
sidebar_position: 1
title: Self-Hosting CHASE
description: Guide to deploying and running CHASE on your own infrastructure
---

# Self-Hosting CHASE

CHASE is designed to be self-hosted, giving you full control over your conference data and infrastructure. This guide walks you through deploying CHASE for your organization.

## Prerequisites

Before you begin, ensure you have:

- **Server/VPS** with at least 2GB RAM and 2 CPU cores
- **Docker** and **Docker Compose** installed
- **Domain name** pointed to your server
- **OIDC Provider** (e.g., Zitadel, Logto, Keycloak) for authentication
- Basic familiarity with command line and Docker

:::info No Built-in Authentication
CHASE does not include built-in authentication. You must configure an OIDC-compliant identity provider. This is by design - it allows you to integrate CHASE with your existing authentication infrastructure.
:::

## Quick Start with Docker

### 1. Clone the Repository

```bash
git clone https://github.com/DeutscheModelUnitedNations/munify-chase.git
cd munify-chase
```

### 2. Configure Environment

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```bash
# Database
DATABASE_URL=postgresql://chase:your-secure-password@db:5432/chase

# OIDC Configuration
OIDC_ISSUER=https://your-auth-provider.com
OIDC_CLIENT_ID=your-client-id
OIDC_CLIENT_SECRET=your-client-secret

# Application
PUBLIC_BASE_URL=https://chase.your-domain.com
```

### 3. Start the Services

```bash
docker compose up -d
```

### 4. Initialize the Database

```bash
docker compose exec app bun run db:push
```

## Architecture Overview

CHASE consists of:

| Component | Description |
|-----------|-------------|
| **Frontend** | SvelteKit application serving the user interface |
| **Backend** | GraphQL API handling business logic |
| **Database** | PostgreSQL for persistent storage |
| **Auth** | External OIDC provider (not included) |

## Recommended OIDC Providers

CHASE works with any OIDC-compliant provider:

- **[Zitadel](https://zitadel.com)** - Open source, can be self-hosted
- **[Logto](https://logto.io)** - Open source, developer-friendly
- **[Keycloak](https://www.keycloak.org)** - Enterprise-grade, self-hosted
- **[Auth0](https://auth0.com)** - Managed service with free tier

## Integration with DELEGATOR

If you're also running DELEGATOR, you can configure both applications to use the same OIDC provider, enabling single sign-on across your entire MUNify stack.

## Production Considerations

### Reverse Proxy

We recommend running CHASE behind a reverse proxy like nginx or Traefik for:

- SSL/TLS termination
- Load balancing
- Request buffering

### Backups

Set up regular PostgreSQL backups:

```bash
# Example daily backup script
docker compose exec db pg_dump -U chase chase > backup-$(date +%Y%m%d).sql
```

### Monitoring

Consider setting up monitoring for:

- Application health endpoints
- Database performance
- Server resources

## Getting Help

- Check the [GitHub Issues](https://github.com/DeutscheModelUnitedNations/munify-chase/issues) for known issues
- Join the community discussions
- Contact the maintainers before deploying for production use

:::tip Reach Out First
The CHASE team recommends contacting them before deploying for actual conference use, as the software has been tested primarily on DMUN events. They can provide guidance specific to your use case.
:::

## Next Steps

- [Contributing Guide](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/CONTRIBUTING.md) - For contributing to CHASE
- [User Manual](https://chase.munify.cloud/docs/user-manual/introduction) - Learn how to use CHASE
