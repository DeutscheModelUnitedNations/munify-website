/**
 * Every page of the site, with its German path (the route folder, German is the base locale) and
 * its English path. One list for Paraglide's URL patterns (`vite.config.ts`), the sitemap, the
 * `hreflang` alternates and the e2e suite.
 */
export const PAGES = [
	{ id: 'home', de: '/', en: '/en' },
	{ id: 'news', de: '/neuigkeiten', en: '/en/news' },
	{ id: 'selfHostChase', de: '/selbst-hosten/chase', en: '/en/self-hosting/chase' },
	{ id: 'selfHostDelegator', de: '/selbst-hosten/delegator', en: '/en/self-hosting/delegator' },
	{ id: 'contribute', de: '/mitmachen', en: '/en/contribute' },
	{ id: 'license', de: '/lizenz', en: '/en/license' },
	{ id: 'imprint', de: '/impressum', en: '/en/imprint' },
	{ id: 'privacy', de: '/datenschutz', en: '/en/privacy' }
] as const;

export type Page = (typeof PAGES)[number];
export type PageId = Page['id'];

/** The 404 pages, prerendered so nginx can answer unknown paths with them; not in the sitemap */
export const NOT_FOUND = { de: '/404', en: '/en/404' } as const;

/**
 * Paraglide URL patterns: the delocalized path is the German one. Every page has its own (the
 * home page too: the catch-all alone would localize it as `/en/`), the catch-all prefix rule last.
 */
export function urlPatterns() {
	return [
		...[...PAGES, { id: 'notFound', ...NOT_FOUND }].map((page) => ({
			pattern: page.de,
			localized: [
				['de', page.de],
				['en', page.en]
			] satisfies [string, string][]
		})),
		{
			pattern: '/:path(.*)?',
			localized: [
				['de', '/:path(.*)?'],
				['en', '/en/:path(.*)?']
			] satisfies [string, string][]
		}
	];
}

export function pageById(id: PageId): Page {
	const page = PAGES.find((candidate) => candidate.id === id);
	if (!page) throw new Error(`Unknown page ${id}`);
	return page;
}

/** The German path of a page, to pass through `localizeHref` */
export function pathOf(id: PageId): string {
	return pageById(id).de;
}

/** The page a German (delocalized) path belongs to */
export function pageOfPath(path: string): Page | undefined {
	const normalized = path.length > 1 ? path.replace(/\/$/, '') : path;
	return PAGES.find((page) => page.de === normalized);
}
