import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vitest/config';
import tailwindcss from '@tailwindcss/vite';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { munifyBrand } from '@deutschemodelunitednations/munify-brand/vite';
import { NOT_FOUND, PAGES, urlPatterns } from './src/lib/site/pages.ts';

export default defineConfig({
	plugins: [
		tailwindcss(),
		// Screenshots as AVIF/WebP `srcset`s with width and height (`<enhanced:img>`)
		enhancedImages(),
		// Favicons, app icons, the web app manifest and the social card come from the MUNify brand
		// package: `/favicon.ico`, `/apple-touch-icon.png` and `/brand/*`, linked by `BrandHead` in
		// the root layout. `static/` holds none of them.
		munifyBrand({
			product: 'munify',
			manifest: {
				description: 'Offene Software für Model-United-Nations-Konferenzen',
				id: '/',
				lang: 'de',
				scope: '/',
				start_url: '/'
			}
		}),
		sveltekit({
			preprocess: vitePreprocess(),
			// Every page is prerendered (`+layout.ts`): the site is plain files behind nginx. Unknown
			// paths get the prerendered `404.html` (`/en/404.html` below `/en/`), which nginx answers
			// with status 404 (no SPA fallback, no soft 404s).
			adapter: adapter({ precompress: true, strict: true }),
			// Every page in both locales, and the files and 404 pages nothing links to
			prerender: {
				entries: [
					...PAGES.flatMap((page) => [page.de, page.en]),
					NOT_FOUND.de,
					NOT_FOUND.en,
					'/sitemap.xml',
					'/robots.txt'
				]
			}
		}),
		// German has no prefix (`baseLocale`), English lives under `/en/`
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			strategy: ['url', 'baseLocale'],
			// German paths are the route folders; English ones are mapped onto them (`pages.ts`)
			urlPatterns: urlPatterns(),
			trailingSlash: 'never'
		})
	],
	test: {
		environment: 'jsdom',
		// Unit tests sit next to the code; e2e/ holds the Playwright specs (`bun run test:e2e`)
		include: ['src/**/*.{test,spec}.ts', 'scripts/**/*.test.ts'],
		// `bun run coverage` writes coverage/coverage-final.json, which fallow scores CRAP against
		// instead of estimating coverage
		coverage: {
			provider: 'v8',
			reportsDirectory: 'coverage',
			include: ['src/**/*.{ts,svelte}', 'scripts/**/*.ts'],
			exclude: ['src/lib/paraglide/**', '**/*.test.ts'],
			reporter: ['text-summary', 'json']
		}
	}
});
