---
sidebar_position: 3
title: Native Client
description: How the Tauri desktop app is built, synced, and released
---

# Native Client

CHASE ships a Tauri-based desktop application for macOS (`.dmg`), Windows (`.exe`), and Linux (`.deb` / `.AppImage`). It wraps the same SvelteKit frontend but runs without a local server — it connects to a remote CHASE instance.

## Architecture

The desktop app lives on the **`native-client`** branch, which is a server-free fork of `main`. It differs from `main` in that all server-side code is stripped:

- No `src/api/` (GraphQL server, Drizzle, handlers)
- No `src/routes/api/` (Yoga endpoint, keepalive, import schemas)
- No `Dockerfile`, `drizzle.config.ts`, `dev.docker-compose.yml`
- No server-only dependencies

The SvelteKit frontend, urql offline client, and all route pages are kept intact.

## Sync Workflow

A GitHub Actions workflow (**Sync Native Client**) keeps `native-client` up to date automatically:

1. Triggers on every push to `main`
2. Merges `main` into `native-client`
3. Strips server-only files using a maintained exclusion list
4. Regenerates the lockfile
5. Runs `svelte-check` and `tsc` to verify the result
6. **If the merge is clean**: pushes directly to `native-client`
7. **If there are conflicts**: opens a pull request for manual resolution

You generally don't need to touch `native-client` directly — just work on `main`.

### Resolving sync conflicts

If the sync workflow opens a PR, check out the `native-client` branch, resolve conflicts, and push. The PR will be updated automatically.

## Release Build

Release builds are triggered by version tags (e.g. `v3.1.0`) pushed to `main`:

1. The **CI** workflow runs checks, builds and publishes the Docker image, and creates a GitHub release
2. The **native-client-build** job checks out `native-client` and waits for the sync workflow to land the tagged commit there (to avoid a race condition)
3. `tauri-action` runs in a matrix across Ubuntu 22.04, Windows, and macOS
4. The resulting installers are attached to the same GitHub release as the Docker image

### Pre-release tags

Tags containing `alpha`, `beta`, or `rc` (e.g. `v3.2.0-beta.1`) are published as GitHub pre-releases and excluded from the auto-updater channel. End-users on stable builds won't receive these automatically.

## Versioning

The `native-client` branch tracks `main`'s version. The version in `package.json` and `src-tauri/tauri.conf.json` must match — the sync workflow keeps them in sync automatically.

## Local development of the desktop app

To run the Tauri app locally you need additional tooling:

- [Rust](https://www.rust-lang.org/tools/install) (stable toolchain)
- Platform-specific Tauri prerequisites — see the [Tauri prerequisites guide](https://tauri.app/start/prerequisites/)

Then:

```bash
# Switch to the native-client branch
git checkout native-client

bun i
bun run tauri dev    # launches desktop app in dev mode
```

The app will connect to the CHASE server URL configured in `src-tauri/tauri.conf.json` or via the environment.

:::info
Do not develop features on `native-client`. Develop on `main` — the sync workflow will carry your changes over.
:::

## Auto-updater

The Tauri app includes Tauri's built-in updater. On startup it checks the GitHub releases endpoint for a newer stable version. Pre-release builds are excluded. Users receive an in-app prompt when an update is available.
