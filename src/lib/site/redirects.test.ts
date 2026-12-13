import { describe, expect, it } from 'vitest';
import { PAGES } from './pages';
import { nginxRedirectMap, oldPaths, resolveOldPath } from './redirects';

const SITE_PATHS = new Set<string>(PAGES.flatMap((page) => [page.de, page.en]));

function isSitePath(target: string): boolean {
	return SITE_PATHS.has(target.split('#')[0]);
}

describe('resolveOldPath', () => {
	it.each([
		['/chase/user-manual/chair/voting', 'https://chase.munify.cloud/docs/user-manual/chair/voting'],
		[
			'/de/chase/user-manual/chair/voting/',
			'https://chase.munify.cloud/docs/user-manual/chair/voting'
		],
		['/chase/faq', 'https://chase.munify.cloud/docs/faq'],
		['/chase/user-manual/category/chair', 'https://chase.munify.cloud/docs'],
		[
			'/delegator/user-manual/reviewer/review-queue',
			'https://delegator.munify.cloud/en/docs/user-manual/team/paper-hub'
		],
		[
			'/de/delegator/user-manual/admin/conference-configuration',
			'https://delegator.munify.cloud/docs/user-manual/team/configuration'
		],
		['/delegator/category/admin', 'https://delegator.munify.cloud/en/docs'],
		['/chase/selfhost/getting-started', '/en/self-hosting/chase'],
		['/de/delegator/selfhost/getting-started', '/selbst-hosten/delegator'],
		['/delegator/developer/setup', '/en/contribute'],
		['/de/tools/developer/contributing', '/mitmachen'],
		['/tools/badge-generator/templates', '/en#mehr'],
		['/de/tools', '/#mehr'],
		['/chase', '/en#chase'],
		['/de/delegator', '/#delegator'],
		['/blog/2026/01/13/welcome', '/en/news'],
		['/de/blog', '/neuigkeiten'],
		['/about', '/en'],
		['/de/about', '/'],
		['/de', '/'],
		['/imprint', '/en/imprint'],
		['/de/privacy.html', '/datenschutz']
	])('%s → %s', (path, target) => {
		expect(resolveOldPath(path)).toBe(target);
	});

	it.each(['/', '/en', '/neuigkeiten', '/en/news', '/impressum', '/brand/icon-512.png'])(
		'leaves %s, a path of this site, alone',
		(path) => {
			expect(resolveOldPath(path)).toBeNull();
		}
	);
});

describe('oldPaths', () => {
	it('sends every old page somewhere that exists', () => {
		for (const path of oldPaths()) {
			const target = resolveOldPath(path);
			expect(target, path).not.toBeNull();
			if (!target) continue;
			if (target.startsWith('https://')) {
				expect(target).toMatch(/^https:\/\/(chase|delegator)\.munify\.cloud\/(en\/)?docs/);
			} else {
				expect(isSitePath(target), `${path} → ${target}`).toBe(true);
			}
		}
	});

	it('covers both languages', () => {
		expect(oldPaths()).toContain('/chase/user-manual/chair/voting');
		expect(oldPaths()).toContain('/de/chase/user-manual/chair/voting');
	});
});

describe('nginxRedirectMap', () => {
	const map = nginxRedirectMap();

	it('lists exact old pages with and without trailing slash', () => {
		expect(map).toContain('\t/chase/faq https://chase.munify.cloud/docs/faq;');
		expect(map).toContain('\t/chase/faq/ https://chase.munify.cloud/docs/faq;');
	});

	it('never redirects the root', () => {
		expect(map).not.toMatch(/^\t\/ /m);
	});

	it('ends with section fallbacks, the German ones first', () => {
		const lines = map.trim().split('\n');
		const regexes = lines.filter((line) => line.startsWith('\t~'));
		expect(regexes[0]).toBe('\t~^/de/chase/ https://chase.munify.cloud/docs;');
		expect(regexes).toContain('\t~^/blog/ /en/news;');
		expect(regexes).toContain('\t~^/de/ /;');
	});
});
