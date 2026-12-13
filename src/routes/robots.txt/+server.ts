import { robotsTxt } from '#lib/seo/sitemap';

// fallow-ignore-next-line unused-export -- a SvelteKit route option, read by the framework
export const prerender = true;

export function GET() {
	return new Response(robotsTxt(), { headers: { 'content-type': 'text/plain' } });
}
