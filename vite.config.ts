import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			// Every page is prerendered (`+layout.ts`): the site is plain files behind nginx. Unknown
			// paths get `404.html`, which nginx answers with status 404 (no SPA fallback, no soft 404s).
			adapter: adapter({ fallback: '404.html', precompress: true, strict: true })
		})
	]
});
