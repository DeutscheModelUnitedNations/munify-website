# munify.cloud

The homepage of [MUNify](https://munify.cloud), the open-source software suite for Model United
Nations conferences by [Deutsche Model United Nations e.V.](https://dmun.de):

- **[CHASE](https://github.com/DeutscheModelUnitedNations/munify-chase)**: chairing software for
  committee sessions, at [chase.munify.cloud](https://chase.munify.cloud)
- **[DELEGATOR](https://github.com/DeutscheModelUnitedNations/munify-delegator)**: registration and
  conference management, at [delegator.munify.cloud](https://delegator.munify.cloud)

The user manuals are part of the apps (`/docs` on each instance). This repository was the
Docusaurus documentation site until the relaunch planned in
[`docs/plans/website.md`](docs/plans/website.md); its old URLs redirect to the new places.

## Development

A prerendered SvelteKit site. Requirements: [Bun](https://bun.sh).

```bash
bun install
bunx lefthook install
bun run dev
```

| Command                           | What                                    |
| --------------------------------- | --------------------------------------- |
| `bun run build` / `preview`       | static site in `build/`, served locally |
| `bun run format` / `lint`         | Prettier, ESLint                        |
| `bun run check`                   | type check (svelte-check)               |
| `bun run test` / `coverage`       | unit tests (vitest)                     |
| `bun run test:e2e`                | Playwright + axe-core on the build      |
| `bun run fallow:audit`            | dead code, duplication, complexity      |
| `bun run i18n:check` / `validate` | translations (German and English)       |
| `bun run releases:fetch`          | refresh the release snapshot for news   |
| `bun run lighthouse`              | Lighthouse CI against the build         |

`docker build .` gives the production image: nginx serving the build with real 404s and the
redirects of the old site.

Conventions are in [CLAUDE.md](CLAUDE.md).
