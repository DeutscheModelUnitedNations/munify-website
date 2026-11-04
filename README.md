# MUNify Documentation

Official documentation website for the MUNify software suite - open source tools for Model United Nations conferences by [DMUN e.V.](https://dmun.de)

**Live site:** [munify.cloud](https://munify.cloud)

## Overview

This repository contains the documentation and landing pages for:

- **[CHASE](https://munify.cloud/chase)** - Conference Hosting and Session Environment (CHAiring SoftwarE)
- **[DELEGATOR](https://munify.cloud/delegator)** - Registration and Delegation Management
- **[Tools](https://munify.cloud/tools)** - Utility tools (Badge Generator, Streamline, etc.)

## Project Structure

```
munify-docs/
├── docs-chase/          # CHASE documentation (Markdown)
│   ├── selfhost/        # Self-hosting guide
│   └── developer/       # Developer documentation
├── docs-delegator/      # DELEGATOR documentation (Markdown)
│   ├── selfhost/        # Self-hosting guide
│   └── developer/       # Developer documentation
├── docs-tools/          # Tools documentation (Markdown)
├── src/
│   └── pages/           # React landing pages
├── static/              # Static assets (images, favicons)
└── blog/                # Blog posts
```

The user manuals of CHASE and DELEGATOR are not here: they live in the apps, next to the pages
they explain, at [chase.munify.cloud/docs](https://chase.munify.cloud/docs) and
[delegator.munify.cloud/docs](https://delegator.munify.cloud/docs) (sources in each app's `docs/`
directory). The old manual URLs of this site redirect there (`Dockerfile`, nginx config).

## Getting Started

We recommend using [Bun](https://bun.sh/) for faster installation and development.

### Installation

```bash
bun install
```

### Local Development

```bash
bun start
```

This starts a local development server at `http://localhost:3000`. Changes are reflected live without restarting.

### Build

```bash
bun run build
```

Generates static files in the `build` directory.

## Editing Content

### Documentation Pages

Documentation is written in Markdown and lives in the `docs-*` directories:

- **CHASE docs:** `docs-chase/`
- **DELEGATOR docs:** `docs-delegator/`
- **Tools docs:** `docs-tools/`

Each documentation section has its own sidebar configured in `sidebars-*.ts`.

#### Adding a New Page

1. Create a new `.md` file in the appropriate directory
2. Add frontmatter with title and position:
   ```md
   ---
   sidebar_position: 1
   title: Your Page Title
   description: Brief description
   ---

   # Your Page Title

   Content goes here...
   ```
3. Add the page to the corresponding sidebar file if needed

### Landing Pages

Landing pages are React components in `src/pages/`:

- `index.tsx` - Main homepage
- `chase/index.tsx` - CHASE landing page
- `delegator/index.tsx` - DELEGATOR landing page
- `about.tsx` - About page
- `imprint.tsx` - Legal imprint
- `privacy.tsx` - Privacy policy

### Static Assets

Images and other static files go in `static/`:

- `static/img/` - Images (logos, icons)
- `static/favicon/` - Favicon files

Reference static assets from `/img/filename.png` in your content.

## Configuration

- `docusaurus.config.ts` - Main site configuration (navbar, footer, plugins)
- `sidebars-chase.ts` - CHASE documentation sidebar
- `sidebars-delegator.ts` - DELEGATOR documentation sidebar
- `sidebars-tools.ts` - Tools documentation sidebar
- `src/css/custom.css` - Global CSS and theme variables

## Learn More

This site is built with [Docusaurus](https://docusaurus.io/). For detailed documentation on features, customization, and deployment:

- [Docusaurus Documentation](https://docusaurus.io/docs)
- [Markdown Features](https://docusaurus.io/docs/markdown-features)
- [Creating Pages](https://docusaurus.io/docs/creating-pages)
- [Styling and Layout](https://docusaurus.io/docs/styling-layout)

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

AGPL-3.0 - See [LICENSE](LICENSE) for details.
