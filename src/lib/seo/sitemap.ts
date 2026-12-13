import type { Page } from '#lib/site/pages';
import { SITE_ORIGIN } from './site';

const url = (path: string) => `${SITE_ORIGIN}${path}`;

/** Every page in both languages, each with its alternates (German is `x-default`) */
export function sitemapXml(pages: readonly Page[]): string {
	const entries = pages.flatMap((page) =>
		[page.de, page.en].map(
			(path) => `\t<url>
		<loc>${url(path)}</loc>
		<xhtml:link rel="alternate" hreflang="de" href="${url(page.de)}"/>
		<xhtml:link rel="alternate" hreflang="en" href="${url(page.en)}"/>
		<xhtml:link rel="alternate" hreflang="x-default" href="${url(page.de)}"/>
	</url>`
		)
	);
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

export function robotsTxt(): string {
	return `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}
