---
sidebar_position: 1
title: Development Setup
description: Setting up your development environment for DELEGATOR
---

# Development Setup

This guide will help you set up a local development environment for DELEGATOR.

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 20.x or later
- **Bun** (recommended) or npm/yarn
- **Docker** and Docker Compose
- **Git**

## Getting the Code

Clone the repository:

```bash
git clone https://github.com/DeutscheModelUnitedNations/munify-delegator.git
cd munify-delegator
```

## Installation

Install dependencies using Bun:

```bash
bun install
```

Or with npm:

```bash
npm install
```

## Database Setup

DELEGATOR uses PostgreSQL. Start the database:

```bash
docker compose up -d postgres
```

Run database migrations:

```bash
bun run prisma migrate dev
```

Seed with sample data (optional):

```bash
bun run prisma db seed
```

## Authentication Setup

DELEGATOR requires an OIDC provider.

### Local Development

Use the included mock provider:

```bash
docker compose up -d mock-oidc
```

### Production-like Setup

Configure your `.env` file:

```env
OIDC_ISSUER=https://your-provider.com
OIDC_CLIENT_ID=your-client-id
OIDC_CLIENT_SECRET=your-client-secret
```

Recommended providers:
- ZITADEL
- Pocket-ID
- Logto

## Environment Configuration

Create your `.env` file:

```bash
cp .env.example .env
```

Key variables:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `OIDC_ISSUER` | Authentication provider URL |
| `OIDC_CLIENT_ID` | OAuth client ID |
| `OIDC_CLIENT_SECRET` | OAuth client secret |
| `SESSION_SECRET` | Session encryption key |

## Running the Development Server

Start the development server:

```bash
bun run dev
```

The application will be available at `http://localhost:5173`.

## Tech Stack

DELEGATOR is built with:

- **Frontend**: Svelte 5, SvelteKit
- **Backend**: Elysia
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: OIDC

## Running Tests

Run the test suite:

```bash
bun test
```

## Common Issues

### Database Connection

If you can't connect to the database:

1. Ensure Docker is running
2. Check `DATABASE_URL` format
3. Verify PostgreSQL container is healthy

### Auth Issues

If authentication fails:

1. Check OIDC configuration
2. Verify redirect URLs match
3. Check provider logs

## Next Steps

- [Contributing Guide](./contributing) - How to contribute
- [GitHub Repository](https://github.com/DeutscheModelUnitedNations/munify-delegator)
