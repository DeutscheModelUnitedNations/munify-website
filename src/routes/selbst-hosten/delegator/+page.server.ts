import { getLocale } from '#lib/paraglide/runtime';
import { contentPage } from '#lib/content/content.server';

// Prerendered: the Markdown is rendered at build time
export function load() {
	return { content: contentPage({ id: 'self-hosting-delegator', locale: getLocale() }) };
}
