import prettier from 'eslint-config-prettier';
import js from '@eslint/js';
import { includeIgnoreFile } from '@eslint/compat';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import ts from 'typescript-eslint';
import { loadConfig } from '@sveltejs/load-config';

// Only what eslint-plugin-svelte reads: the rest of the SvelteKit config holds functions,
// which ESLint's cache cannot serialize.
const loadedSvelteConfig = (await loadConfig('./', { traverse: false }))?.config;
const svelteConfig = loadedSvelteConfig && {
	compilerOptions: loadedSvelteConfig.compilerOptions,
	preprocess: loadedSvelteConfig.preprocess
};
const gitignorePath = fileURLToPath(new URL('./.gitignore', import.meta.url));

export default ts.config(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node }
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser,
				svelteConfig
			}
		}
	},
	{
		rules: {
			// A leading underscore marks a name a signature or a destructuring needs but nobody reads
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
					destructuredArrayIgnorePattern: '^_'
				}
			],
			'@typescript-eslint/no-explicit-any': 'error',
			// The site renders only our own markdown and JSON-LD, each through one escaping helper
			'svelte/no-at-html-tags': 'warn',
			// Internal links go through Paraglide's `localizeHref` (German at the root, English under
			// `/en/`), which `resolve()` knows nothing of; the site has no base path to add.
			'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }]
		}
	}
);
