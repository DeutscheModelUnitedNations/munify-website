---
sidebar_position: 1
title: Development Setup
description: Setting up development environments for MUNify tools
---

# Tools Development Setup

This guide covers setting up development environments for MUNify utility tools.

## Badge Generator

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

```bash
git clone https://github.com/DeutscheModelUnitedNations/badgeGenerator.git
cd badgeGenerator
npm install
npm run dev
```

### Tech Stack

- HTML/CSS/JavaScript
- PDF generation library
- Canvas API for rendering

## Streamline

### Prerequisites

- Go 1.21+ or Node.js 20+
- Docker (for running services)

### Setup

```bash
git clone https://github.com/DeutscheModelUnitedNations/munify-streamline.git
cd munify-streamline
```

For local development:

```bash
go run main.go
```

Or with Docker:

```bash
docker compose up
```

### Tech Stack

- Go or Node.js
- REST API
- YAML configuration

## Other Tools

### Masterplan Slack

```bash
git clone https://github.com/DeutscheModelUnitedNations/masterplan-slack.git
cd masterplan-slack
npm install
```

Requires:
- Slack API credentials
- Google Sheets API access

## Development Guidelines

### Code Style

- Use consistent formatting
- Follow language conventions
- Comment complex logic

### Testing

Test your changes:

```bash
npm test
# or
go test ./...
```

### Documentation

Update docs when adding features.

## Running the Full Stack

To run all MUNify services together:

1. Start PostgreSQL
2. Start CHASE
3. Start DELEGATOR
4. Start Streamline

Use Docker Compose for convenience:

```bash
docker compose -f docker-compose.full.yml up
```
