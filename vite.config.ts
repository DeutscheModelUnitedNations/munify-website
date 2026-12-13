import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			// Every page is prerendered (`+layout.ts`): the site is plain files behind nginx. Unknown
			// paths get `404.html`, which nginx answers with status 404 (no SPA fallback, no soft 404s).
			adapter: adapter({ fallback: '404.html', precompress: true, strict: true })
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
			include: ['src/**', 'scripts/**'],
			exclude: ['src/lib/paraglide/**', '**/*.test.ts'],
			reporter: ['text-summary', 'json']
		}
	}
});
