import { renderContent, type ContentPage } from './render';

/** The subpages' Markdown, read at build time (the pages are prerendered) */
const SOURCES: Record<string, string> = import.meta.glob('/content/*/*.md', {
	eager: true,
	import: 'default',
	query: '?raw'
});

const CONTENT_IDS = [
	'imprint',
	'privacy',
	'license',
	'contribute',
	'self-hosting-chase',
	'self-hosting-delegator'
] as const;
export type ContentId = (typeof CONTENT_IDS)[number];

export function contentPage({ id, locale }: { id: ContentId; locale: string }): ContentPage {
	const source = SOURCES[`/content/${locale}/${id}.md`];
	if (source === undefined) throw new Error(`No content ${id} in ${locale}`);
	return renderContent(source);
}
