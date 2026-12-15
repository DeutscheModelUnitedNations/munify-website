# CLAUDE.md

munify.cloud: the homepage of the MUNify suite (CHASE, DELEGATOR) by DMUN e.V. It presents the
apps and links to their instances; it holds **no user manual** (the apps ship their own through
`@deutschemodelunitednations/docs-kit`). Requirements and plan: `docs/plans/website.md`.

It shares stack, tooling and conventions with MUNify DELEGATOR and CHASE: when something is not
answered here, how DELEGATOR does it is the intended answer.

## Stack

SvelteKit 3 + Svelte 5 (runes), **`adapter-static`, every page prerendered** (`+layout.ts`), no
server code. Tailwind 4 + DaisyUI with the corporate identity's DMUN themes, Outfit (self-hosted
via Fontsource), Phosphor icons. Paraglide-JS: German at the root, English under `/en/`. Bun.

## Commands

```bash
bun install
bunx lefthook install   # git hooks
bun run dev
bun run build           # static site in build/
bun run preview

bun run format / format:check
bun run lint
bun run check           # PREFERRED type check (svelte-check --tsgo)
bun run typecheck       # tsc (TypeScript 7)
bun run test / coverage # vitest; coverage feeds fallow's CRAP scores
bun run test:e2e        # Playwright + axe-core against the built site
bun run fallow / fallow:audit / fallow:health
bun run i18n:check / i18n:validate / i18n:translate
bun run releases:fetch  # refresh src/lib/data/releases.json from GitHub
bun run lighthouse      # Lighthouse CI against build/
```

`PLAYWRIGHT_CHROMIUM_PATH` points the e2e suite at an installed Chromium instead of
`playwright install`'s.

## Structure

- `src/routes/` pages; `src/lib/components/` (`layout/` for header, footer, toggles),
  `src/lib/helpers/` pure logic with tests, `src/lib/state/` runes state, `src/lib/seo/` titles
  and site constants. `messages/{de,en}.json` translations.
- `src/lib/site/pages.ts` is **the one list of pages** (German and English path): Paraglide's URL
  patterns, the prerender entries, the sitemap, `hreflang` and the e2e suite read it. A new page
  goes there. `redirects.ts` beside it holds the old Docusaurus URLs (301s).
- `content/{de,en}/*.md`: the text pages (guides, contribute, license, imprint, privacy) with
  `title`/`description` frontmatter, rendered by `#lib/content/render` in prerendered
  `+page.server.ts` loads, so neither markdown nor renderer reaches the browser.
- `src/lib/data/releases.json`: the release snapshot the news are built from.
  `bun run releases:fetch` refreshes it from GitHub (CI does before every image build; a failed
  fetch keeps the old one). Only `*.server.ts` modules and server loads read it. A release shows
  the notes the apps' `release-summary` job writes (`munify-notes-data` JSON comment: focus,
  items by audience with what came before, fixes), else an older prose summary, else GitHub's
  change list; GitHub's full list follows folded as the detailed changelog (`#lib/releases/parse`,
  `ReleaseNotes.svelte`).
  `src/lib/data/facts.ts`: hand-kept numbers (null hides one), conferences, tools, URLs.
- Screenshots: `src/lib/assets/screenshots/<app>/<locale>/<theme>/`, served through
  `@sveltejs/enhanced-img` (AVIF/WebP srcsets) by `Screenshot.svelte`, light and dark both in
  the HTML, CSS shows the one of the theme.
- Videos: one feature video per app, `src/lib/assets/videos/<app>/<locale>/video.{mp4,webm,jpg}`
  (light only, poster), shown large by `FeatureVideo.svelte` with native controls: muted, starts
  once on screen, pauses off screen, stops on its outro card, never on its own for reduced motion
  or once the reader used its controls (`#lib/helpers/videoPlayback`). The screenshots sit below
  it as thumbnails (`ShotGallery.svelte`) that open large in a `<dialog>`.
- Screenshots and videos come from the apps: their `Website screenshots` workflows run
  `bun run docs:screenshots marketing/` on every release and open a PR here. Don't edit them by
  hand.
- `e2e/` Playwright specs; `docs/plans/` plans.

## Deploy

`Dockerfile` builds the site and serves it with nginx (`nginx/site.conf`): every page is a file,
unknown paths answer 404 with the 404 page of their language, trailing slashes 301 away, old
Docusaurus URLs 301 through the map `scripts/nginxRedirects.ts` writes at image build. CI
(`ci.yml`) publishes `ghcr.io/deutschemodelunitednations/munify-docs` from `main` once every check
passed and calls Dokploy's deploy webhook (`DOKPLOY_DEPLOY_WEBHOOK_URL`). It also runs daily and on
an `app-released` `repository_dispatch`, so the news follow the apps' releases. Lighthouse CI
(`bun run lighthouse`, `lighthouserc.cjs`) keeps every category at 95.

## Conventions

- **Brand**: logos, favicons, manifest and social card only from
  `@deutschemodelunitednations/munify-brand` (`Logo`, `BrandHead`, the `munifyBrand` Vite plugin);
  `static/` holds none. Its `GUIDELINES.md` is binding: DMUN-Blau `#01548F` never on navy (the
  logo is white there, `--munify-logo`), turquoise only as an accent, flat (no gradients, shadows),
  zero radius on boxes.
- **SEO from the start**: every page prerendered with its content in the HTML, a title through
  `pageTitle` (`<page> – MUNify`), one `h1`, semantic landmarks. Canonical, `hreflang`, Open Graph
  and JSON-LD come with the `Seo` component (plan, step 2).
- **Links**: internal links go through Paraglide's `localizeHref`, never `resolve()` (the ESLint
  rule ignores links for that reason). The language switch uses plain links so crawlers reach
  both languages.
- **Accessibility** as in the apps: one `<main id="main-content" tabindex="-1">` per page for the
  skip link, every icon `aria-hidden="true"`, names on icon-only controls, state as
  `aria-pressed`, motion off for `prefers-reduced-motion`, the high contrast variant
  (`data-contrast="more"`) passing 4.5:1. `e2e/accessibility.spec.ts` runs axe over every page in
  `ROUTES`; add new pages there.
- **Theme and contrast** follow the system until chosen; `src/app.html` sets both before the
  first paint and mirrors `#lib/helpers/theme` and `#lib/helpers/contrast`.
- **Imports**: `#lib/...` without extension (runes modules keep `.svelte.js`, components
  `.svelte`). A new prefix touches `package.json` `imports` and `tsconfig.json` `paths`.
- **Type safety**: no `any`, no casts. **Functions only**: no classes; two or more parameters take
  one object.
- **Dependencies** are devDependencies (the build bundles everything).
- **Tests**: logic in plain functions with a `*.test.ts` beside it; user-visible behaviour in an
  e2e spec. New features and fixes ship with tests.

## fallow

Configured in `.fallowrc.jsonc`. The pre-commit hook runs `fallow audit --base HEAD` and fails on
findings the commit introduces (unused exports and files, duplication, complexity); CI audits the
PR with the unit coverage and fails on new findings. Fix a finding rather than suppress it; a
legitimate one gets `// fallow-ignore-next-line <issue-type> -- <reason>`.

## Git, commits, PRs

- Conventional commits `<type> (<scope>): <description>` (`feat`, `fix`, `style`, `refactor`,
  `perf`, `docs`, `test`, `chore`, `build`, `ci`; `deps` for PRs).
- Lefthook: pre-commit formats staged files and gates on new fallow findings; pre-push runs
  tests, lint and format on the pushed files, the type check, the i18n checks and an advisory
  fallow audit.
- PR titles follow the same convention; no labels needed.
- **Cloud sessions** (`CLAUDE_CODE_REMOTE=true`): work survives only as commits; commit and push
  each step.
