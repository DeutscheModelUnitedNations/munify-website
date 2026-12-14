# munify.cloud relaunch

munify.cloud stops being a documentation site. CHASE and DELEGATOR ship their own user manuals
(`/docs` in each app, built with `@deutschemodelunitednations/docs-kit`), so this repository
becomes the suite's homepage: a prerendered SvelteKit site that presents the two apps, says who is
behind them, and sends people to the instances.

## Goals

1. Present MUNify, CHASE and DELEGATOR so a conference organiser understands in one scroll what
   they do and whether they can use them.
2. Link to the instances: `chase.munify.cloud` (open to other MUNs) and `delegator.munify.cloud`
   (DMUN conferences; other MUNs on request).
3. Give self-hosters and contributors a correct starting point.
4. Show sponsors and the public who builds it (DMUN e.V., volunteers, open source).
5. Be found: rank for "MUN software", "Model United Nations Konferenzsoftware", "speakers list
   app", "MUN registration" and the product names.

Non-goals: user manuals (the apps own them), accounts, a CMS, tracking.

## Audience

In this order; the top of the page is written for the first.

1. **Conference organisers** (in and beyond DMUN): what it does, can we use it, how to reach us.
2. **Self-hosters and developers**: license, stack, how to run it, how to contribute.
3. **Sponsors and the public**: who is behind it, what it has achieved.

## Stack

- SvelteKit 3 + Svelte 5 (runes), **`adapter-static`, every page prerendered**. No server code.
- Tailwind 4 + DaisyUI, Phosphor icons (`ph-duotone`), Outfit.
- Paraglide-JS: **German default (no prefix), English under `/en/`**, like DELEGATOR.
- Markdown subpages rendered at build time (mdsvex or the docs kit's `renderDoc`, decided in
  step 1).
- Bun, TypeScript (no `any`, no casts), `#lib` subpath imports, Vitest, Playwright + axe-core,
  ESLint, Prettier, fallow, lefthook: the apps' setup and conventions, conventional commits,
  PR lint with labels.
- Brand: `@deutschemodelunitednations/munify-brand` (`Logo`, `BrandHead`, the `munifyBrand` Vite
  plugin for favicons, manifest and the og-card). `static/` holds no logo or icon.
- Deploy: static files in an nginx image, published to ghcr and deployed via Dokploy, like the apps.

## Brand and design

The brand's `GUIDELINES.md` is binding:

- Colours: DMUN-Blau `#01548F` for the logo and accents on light grounds, navy `#1B1837` as the
  dark ground, paper `#F0EFF5`, white. Turquoise `#6D9392` only as an accent (stripes, charts,
  decoration), never on a logo. **DMUN-Blau never on navy**: there the logo is white.
- Flat: no gradients, shadows, glows; `--radius-*: 0`.
- Logos only from the package, at their minimum sizes, with their clear space. Products use their
  own symbols (CHASE: arch over a rostrum, DELEGATOR: seating grid).

**Bold, editorial look**:

- Large Outfit headlines (300/600 mix like the wordmark), generous whitespace, full-bleed sections
  alternating paper and navy.
- Graphics built from the brand's vocabulary: arcs and squares, angles on multiples of 15°, one
  band weight. Signature moment: in the hero the chamber symbol draws itself, and each product
  section starts with its symbol assembling from the chamber's pieces (SVG, CSS/Svelte
  transitions, no animation library unless needed).
- Scroll reveals for sections and screenshots; clips autoplay muted, inline, looping, paused when
  off screen.
- **`prefers-reduced-motion`**: no drawing, no reveals, clips show their poster frame with a play
  button.

**Themes**: follow the system, with a toggle (stored in `localStorage`, set before first paint to
avoid a flash). Light: white/paper grounds; dark: navy grounds. The editorial navy sections stay
navy in both. Screenshots follow the theme (the apps capture both).

**Accessibility** (same bar as the apps): one `<main id="main-content">`, skip link, every icon
`aria-hidden`, names on icon-only controls, `aria-pressed` on the theme toggle, a high-contrast
variant (`data-contrast="more"`) passing 4.5:1, focus visible on every control, clips with
captions or a text equivalent, alt text on every screenshot. `e2e/accessibility.spec.ts` runs axe
over every page in both locales and themes.

## SEO (from the first commit)

- **Every page prerendered** with full content in the HTML; no content that only appears after
  hydration.
- **`Seo` head component** on every page: `<title>` (`<page> – MUNify`, the home page
  `MUNify – <claim>`), meta description (per locale, 140–160 chars), canonical URL, `hreflang`
  for `de`, `en` and `x-default` (German), Open Graph and Twitter tags. The share image is the
  brand's og-card from `BrandHead` (MUNify's on general pages, CHASE's/DELEGATOR's on their
  sections' deep links if we add product pages); `Seo` adds only texts, so no page sends two
  `og:image`.
- **Structured data** (JSON-LD, `<` escaped): `Organization` (DMUN e.V., logo, `sameAs` GitHub and
  dmun.de), `WebSite`, and one `SoftwareApplication` per app (`applicationCategory:
BusinessApplication`, `operatingSystem: Web`, `offers` price 0, `license` AGPL-3.0, `url` of the
  instance, `codeRepository`). Release list as `ItemList`; self-hosting pages as `TechArticle`.
- **`/sitemap.xml`** generated at build from the route list, both locales with alternates;
  **`/robots.txt`** allowing everything and naming the sitemap.
- **Real 404s**: nginx serves `404.html` with status 404. The current config's SPA fallback
  (`try_files … /index.html`) answers every unknown URL 200 with the home page (soft 404s) and
  goes.
- **Redirects are 301s in nginx** (see "Old URLs"), so the old pages' ranking passes on.
- **Semantic HTML**: one `h1` per page, ordered headings, landmark elements, descriptive link
  texts ("Open CHASE", not "click here").
- **Performance as a ranking factor**: Lighthouse ≥ 95 in every category on the home page (CI
  check with `@lhci/cli` against the built site). Self-hosted, subset Outfit (`font-display: swap`,
  preloaded); screenshots as AVIF/WebP with `srcset` and explicit width/height (no layout shift),
  lazy below the fold; clips as short H.264/WebM with poster, `preload="none"`; no JS needed to
  read the page; long cache headers on hashed assets, short on HTML.
- Search Console: verify the domain (DNS) once live and submit the sitemap; noted in the
  runbook, not code.

## Pages

| Path (German; English under `/en/…`)                          | Content                                                                    |
| ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `/`                                                           | The homepage (sections below)                                              |
| `/neuigkeiten` · `/en/news`                                   | All release summaries of both apps, newest first, filter by app            |
| `/selbst-hosten/chase` · `…/delegator` (`/en/self-hosting/…`) | Self-hosting guide per app                                                 |
| `/mitmachen` · `/en/contribute`                               | How to contribute: repos, dev setup in short, links to each `CONTRIBUTING` |
| `/lizenz` · `/en/license`                                     | AGPL-3.0 for the apps, MIT for the docs kit, the brand marks license       |
| `/impressum` · `/en/imprint`                                  | Ported from today's `imprint.tsx`                                          |
| `/datenschutz` · `/en/privacy`                                | Ported from `privacy.tsx`, rewritten for a static site without tracking    |
| `404`                                                         | Friendly page with links to the home page and both apps' manuals           |

Slugs are localised; whether German slugs are worth it (SEO for German searches) versus one slug
set for both is decided in step 1 with Paraglide's URL patterns.

### Homepage sections

1. **Hero** (navy, full height on desktop): MUNify lockup, the claim, one sentence, three calls to
   action: "CHASE öffnen", "DELEGATOR öffnen", "Auf GitHub ansehen". The chamber symbol draws
   itself beside the headline.
2. **The suite in one line each**: two tiles (CHASE, DELEGATOR) with symbol, one-liner and an
   anchor to their sections. Reads as "registration before, chairing during the conference".
3. **CHASE** (paper): what it does (speakers lists, digital voting, roll call, resolution editing,
   committee status, presentation view, works offline), 3–4 screenshots and one or two clips,
   "CHASE öffnen". Note: **free to use for other MUNs** on our instance, or self-hosted.
4. **DELEGATOR** (white): registration, delegation and role assignment, papers and reviews,
   payments and postal documents, schedule, messages, certificates; screenshots and clips,
   "DELEGATOR öffnen". Note: **run for DMUN conferences; other MUNs who want their organisation
   handled through us can write to support@munify.cloud**, or self-host.
5. **In use** (navy): MUN-SH and MUNBW with logos (white versions on navy, permission given),
   hand-maintained numbers (e.g. conferences run, participants registered, papers reviewed,
   votes held), open-source facts (AGPL-3.0, contributors, built by volunteers at DMUN e.V.).
   Numbers and contributor counts live in one data file (`src/lib/data/facts.ts`) with the date
   they were last updated.
6. **Neuigkeiten**: the newest version of each app (summary or change list) with a link to its
   changelog on GitHub, and a link to `/neuigkeiten`.
7. **Selbst hosten und mitmachen**: short pitch, links to the self-hosting guides, `/mitmachen`
   and GitHub.
8. **Mehr aus MUNify**: a small mention of the Badge Generator and Streamline with one line each
   and a link to their repositories (no hosted instances).
9. **Footer**: MUNify mark, DMUN e.V. link, product links, manuals of both apps, GitHub, contact
   (support@munify.cloud, GitHub Discussions/issues), imprint, privacy, license, language and theme
   switch.

## Claim proposals

Pick one (or mix); the hero sentence below each is a suggestion.

1. **DE:** „Software für Model United Nations. Von MUNer\*innen gebaut.“
   **EN:** "Software for Model United Nations. Built by people who run them."
   _Hero sentence:_ "Von der Anmeldung bis zur letzten Abstimmung: MUNify begleitet eure Konferenz,
   offen, kostenlos und aus der Praxis von DMUN e.V."
2. **DE:** „Von der Anmeldung bis zur Abstimmung.“ · **EN:** "From registration to the final vote."
   (Names the two apps' span; works as a one-line hero.)
3. **DE:** „Die Konferenz läuft. Die Technik auch.“ · **EN:** "Run the conference, not the paperwork."
4. **DE:** „Offene Software für Model United Nations.“ · **EN:** "Open software for Model United
   Nations." (Plainest, strongest for search.)
5. **DE:** „Ein Saal. Alle Werkzeuge.“ · **EN:** "One chamber. Every tool." (Plays on the chamber
   logo; best as a section headline, weaker as the main claim for search.)

Recommendation: 2 as the claim, 4's wording in the `<title>` and meta description for search.

## Release notes ("Neuigkeiten")

1. **In each app's release workflow** (CHASE, DELEGATOR; separate PRs there): after the GitHub
   release is created, a job gives Claude the commits/PR titles since the previous tag and asks
   for a short summary for organisers in German and English (what changed for whom, no internals).
   It appends it to the release body between markers:

   ```
   <!-- munify-summary:de -->…<!-- /munify-summary:de -->
   <!-- munify-summary:en -->…<!-- /munify-summary:en -->
   ```

   The summary stays reviewable and editable on GitHub; a release without markers falls back to
   its title and a link. The API key is a repository secret of the app repos only.

2. **The site** fetches the releases of both repos at build time (GitHub REST, unauthenticated or
   with the workflow token), parses the markers, and prerenders `/neuigkeiten` and the homepage
   teaser. A failed fetch keeps the last committed snapshot (`src/lib/data/releases.json`,
   refreshed by the build job) so a GitHub outage never breaks a deploy.
3. **Rebuilds**: a scheduled workflow (daily) and a `repository_dispatch` sent by the apps' release
   workflows.

## Screenshots and videos

1. **In each app**: marketing shots in the existing screenshot pipeline (a `marketing/` id
   prefix), both themes, German and English (CHASE also has pt), at 1600 px wide. Videos: one
   feature video per app (`marketing/video`, at most two minutes, English and German, light),
   scripted scenes filmed through the CDP screencast and composed at 1920×1080 with brand cards,
   captions and music (`scripts/docs-screenshots/video/`), encoded to MP4 (H.264), WebM (VP9) and
   a poster with ffmpeg. They replaced the short clips the first version had.
2. A workflow in each app (`Website screenshots`) opens a PR on this repo with the new files under
   `src/lib/assets/screenshots/<app>/<locale>/<theme>/` and `src/lib/assets/videos/<app>/<locale>/`, like CHASE's `Docs screenshots`
   workflow does for its manual.

## Old URLs

Docusaurus served English by default (`/chase/…`, `/delegator/…`, `/tools/…`, `/blog/…`, `/about`)
and German under `/de/…`. The new site turns that around (German default, English under `/en/`),
so unprefixed old paths go to the English targets. nginx answers them with 301s:

| Old                                            | New                                                     |
| ---------------------------------------------- | ------------------------------------------------------- |
| `/chase/user-manual/<path>`                    | `https://chase.munify.cloud/docs/<mapped path>`         |
| `/delegator/user-manual/<path>`                | `https://delegator.munify.cloud/docs/<mapped path>`     |
| `/chase/selfhost/…`, `/delegator/selfhost/…`   | `/selbst-hosten/chase`, `/selbst-hosten/delegator`      |
| `/delegator/developer/…`, `/tools/developer/…` | `/mitmachen`                                            |
| `/chase`, `/delegator`                         | `/#chase`, `/#delegator`                                |
| `/tools`, `/tools/…`                           | `/#mehr`                                                |
| `/blog`, `/blog/…`                             | `/neuigkeiten`                                          |
| `/about`                                       | `/`                                                     |
| `/imprint`, `/privacy`                         | `/en/imprint`, `/en/privacy`                            |
| German copies under `/de/…`                    | the same targets in German (unprefixed on the new site) |

The manual mapping is a table generated once from the old sidebars and the apps' `docs/` trees
(best match by slug, else the manual's start page), kept in `redirects.ts`, turned into the nginx
config at build, and tested (every old path in the last Docusaurus build answers a 301 to a page
that exists).

## Contact

- Email: **support@munify.cloud** (`mailto:` link, also in the `Organization` JSON-LD as
  `contactPoint`).
- GitHub: Discussions where enabled, otherwise the issue trackers of the apps.

## Plan

Each step is a commit (or PR) on its own; the site goes live after step 5.

**Status (2026-12-13):** steps 1–5 are built in this repository (design direction A from the design
canvas). The hero has the two app blocks in place of separate tiles (sections 1 and 2 merged).
Steps 6 and 7 are built on the app repositories' `claude/gracious-brahmagupta-hpuqt4` branches:
each app has a `release-summary` job after its release (Claude, `claude-opus-5-5` with server-side
refusal fallbacks, structured output `{de, en}`, effort low) that writes the markers and sends the
`app-released` dispatch, and a `Website screenshots` workflow that runs
`bun run docs:screenshots marketing/` on every release and opens a PR here with
`src/lib/assets/screenshots/<app>/<locale>/<theme>/<name>.jpg`. They need the secrets
`ANTHROPIC_API_KEY`, `WEBSITE_DISPATCH_TOKEN` and `WEBSITE_SCREENSHOTS_TOKEN` in the app repos;
each step warns and is skipped without its secret.
The clips are built too: the same run records them (Playwright `recordVideo`, ffmpeg to H.264
MP4, VP9 WebM and a poster) into `src/lib/assets/clips/<app>/…`, and `Clip.svelte` shows them in
the app sections: CHASE's speakers list and a vote on a phone, DELEGATOR's sighting.

1. **Scaffold**: remove Docusaurus (keep the old content on a tag `docusaurus-final` for
   reference), set up SvelteKit + adapter-static, Tailwind/DaisyUI, Paraglide (de/en), brand
   package and plugin, Outfit, theme + contrast toggles, lint/format/check/test/fallow/lefthook,
   CI (check, test, build, axe, Lighthouse), PR lint. Decide markdown rendering and slug strategy.
2. **SEO base**: `Seo` component, JSON-LD builders, sitemap, robots, 404 page, nginx config with
   real 404s and cache headers, Dockerfile, deploy workflow (ghcr + Dokploy).
3. **Homepage**: sections 1–9 with hand-made screenshots, brand graphics and animations, reduced
   motion, accessibility pass, texts in de/en.
4. **Subpages**: self-hosting guides (rewritten against the apps' compose files and
   `.env.example`, tested on a fresh server or container), contribute, license, imprint, privacy.
5. **Releases and redirects**: build-time release fetch with snapshot fallback (summaries absent
   until step 6), `/neuigkeiten`, homepage teaser, redirect table + tests. **Go live.**
6. **App repos**: release-summary job in CHASE and DELEGATOR, `repository_dispatch` to this repo.
7. **App repos**: marketing shots and clips in the screenshot pipelines, PRs into this repo.

## Open

- Wording of the numbers and their current values (hand-maintained in `facts.ts`).
- MUN-SH and MUNBW logo files (SVG, white and colour versions); the site shows name tiles until
  then.
- Whether GitHub Discussions is enabled on the org/repos.
- Rename this repository (`munify-docs` → `munify-website`) once live; GitHub redirects the old
  name.
