---
title: Contribute
description: How to contribute to MUNify: report bugs, suggest ideas, translate and write code. With the repositories, local development in a few commands and the rules for pull requests.
---

MUNify is built by volunteers at Deutsche Model United Nations e.V., and every bit of help counts: a well-described bug as much as a new feature.

## Without code

- **Report a bug or suggest an idea:** in the issues of [CHASE](https://github.com/DeutscheModelUnitedNations/munify-chase/issues) or [DELEGATOR](https://github.com/DeutscheModelUnitedNations/munify-delegator/issues). Say what you did, what you expected and what happened.
- **Improve the manuals:** they are Markdown files in the apps' `docs/` folders. A pull request fixing one is a good first contribution.
- **Translate:** the texts are in the apps' `messages/` folders (CHASE in German, English and Portuguese, DELEGATOR in German and English).
- **Tell us about your conference:** write to [support@munify.cloud](mailto:support@munify.cloud) what worked and what was missing.

## The repositories

| Repository                                                                         | What it is                                                     |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| [munify-chase](https://github.com/DeutscheModelUnitedNations/munify-chase)         | CHASE, the chairing software for committee sessions            |
| [munify-delegator](https://github.com/DeutscheModelUnitedNations/munify-delegator) | DELEGATOR, registration and organisation before the conference |
| [munify-docs-kit](https://github.com/DeutscheModelUnitedNations/munify-docs-kit)   | The manual, help and tours both apps share                     |
| [munify-docs](https://github.com/DeutscheModelUnitedNations/munify-docs)           | this website                                                   |

Both apps share one stack: SvelteKit with Svelte 5, TypeScript, PostgreSQL with Drizzle, GraphQL through rumble, Tailwind with daisyUI, Paraglide for translations, and Bun.

## Run it locally

You need [Docker](https://www.docker.com/get-started/), [Bun](https://bun.sh) and Node.js.

```bash
git clone https://github.com/DeutscheModelUnitedNations/munify-chase
cd munify-chase
bun install
cp .env.example .env
bun run dev
```

DELEGATOR works the same with `munify-delegator`. `bun run dev` starts the database in Docker and the dev server with a built-in test login that signs you in as any test person with one click. How to load test data is in the repository's `CONTRIBUTING.md`.

## How a contribution goes

1. **Issue first:** describe in the issue how you want to solve it before you start. Issues labelled **good first issue** are a good way in.
2. **Own branch:** work on a branch and open a pull request against `main`.
3. **Conventional commits:** for example `feat (papers): save drafts` or `fix (auth): catch login errors`.
4. **Pull request with title and label:** the title follows the same pattern, plus a label such as `PR: Feature` or `PR: Bug`. CI checks both.
5. **Tests and checks:** `bun run check`, `bun run lint` and `bun run test` also run in CI. New features come with tests.

All the details are in the repositories' guides: [CONTRIBUTING of CHASE](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/CONTRIBUTING.md) and [CONTRIBUTING of DELEGATOR](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/CONTRIBUTING.md). Every contribution follows the repository's code of conduct and is published under its license (AGPL-3.0).
