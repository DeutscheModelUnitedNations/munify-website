import { describe, expect, it } from 'vitest';
import { PAGES } from '#lib/site/pages';
import { robotsTxt, sitemapXml } from './sitemap';

describe('sitemapXml', () => {
	const xml = sitemapXml(PAGES);

	it('lists every page in both languages', () => {
		for (const page of PAGES) {
			expect(xml).toContain(`<loc>https://munify.cloud${page.de}</loc>`);
			expect(xml).toContain(`<loc>https://munify.cloud${page.en}</loc>`);
		}
		expect(xml.match(/<url>/g)).toHaveLength(PAGES.length * 2);
	});

	it('gives each entry its alternates', () => {
		expect(xml).toContain(
			'<xhtml:link rel="alternate" hreflang="en" href="https://munify.cloud/en/news"/>'
		);
		expect(xml).toContain(
			'<xhtml:link rel="alternate" hreflang="x-default" href="https://munify.cloud/neuigkeiten"/>'
		);
	});

	it('leaves out the 404 pages', () => {
		expect(xml).not.toContain('/404');
	});
});

describe('robotsTxt', () => {
	it('allows everything and names the sitemap', () => {
		expect(robotsTxt()).toContain('Allow: /');
		expect(robotsTxt()).toContain('Sitemap: https://munify.cloud/sitemap.xml');
	});
});
