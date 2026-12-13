import { describe, expect, it } from 'vitest';
import { NOT_FOUND, PAGES, pageById, pageOfPath, pathOf, urlPatterns } from './pages';

describe('pages', () => {
	it('has unique ids and paths, English ones under /en', () => {
		expect(new Set(PAGES.map((page) => page.id)).size).toBe(PAGES.length);
		expect(new Set(PAGES.flatMap((page) => [page.de, page.en])).size).toBe(PAGES.length * 2);
		for (const page of PAGES) expect(page.en === '/en' || page.en.startsWith('/en/')).toBe(true);
	});

	it('finds pages by id and path', () => {
		expect(pathOf('news')).toBe('/neuigkeiten');
		expect(pageById('imprint').en).toBe('/en/imprint');
		expect(pageOfPath('/lizenz/')?.id).toBe('license');
		expect(pageOfPath('/')?.id).toBe('home');
		expect(pageOfPath('/nope')).toBeUndefined();
	});

	it('maps every page and the 404 onto its German path, the catch-all last', () => {
		const patterns = urlPatterns();
		expect(patterns.at(-1)?.pattern).toBe('/:path(.*)?');
		expect(patterns).toContainEqual({
			pattern: '/neuigkeiten',
			localized: [
				['de', '/neuigkeiten'],
				['en', '/en/news']
			]
		});
		expect(patterns.some((pattern) => pattern.pattern === NOT_FOUND.de)).toBe(true);
		expect(patterns).toContainEqual({
			pattern: '/',
			localized: [
				['de', '/'],
				['en', '/en']
			]
		});
	});
});
