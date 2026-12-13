import { sitemapXml } from '#lib/seo/sitemap';
import { PAGES } from '#lib/site/pages';

// fallow-ignore-next-line unused-export -- a SvelteKit route option, read by the framework
export const prerender = true;

export function GET() {
	return new Response(sitemapXml(PAGES), { headers: { 'content-type': 'application/xml' } });
}
