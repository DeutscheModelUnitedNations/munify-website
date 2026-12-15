import { pathOf } from '#lib/site/pages';
import { APPS, type App, type Release } from './parse';

/** How many releases per app the news page lists; older ones are on GitHub */
const NEWS_PER_APP = 40;

/** Releases worth a news entry: release notes, a summary or at least one change for organisers */
export function hasNews(release: Release): boolean {
	return release.notes !== null || release.summary !== null || release.changes.length > 0;
}

/** The news page's list: newest first, at most `perApp` with news per app */
export function newsList({
	releases,
	perApp = NEWS_PER_APP
}: {
	releases: readonly Release[];
	perApp?: number;
}): Release[] {
	const kept = new Set(
		APPS.flatMap((app) =>
			releases.filter((release) => release.app === app && hasNews(release)).slice(0, perApp)
		)
	);
	return releases.filter((release) => kept.has(release));
}

/** The app a `?app=` value names, or null for all */
export function appFilterOf(value: string | null): App | null {
	return value === 'chase' || value === 'delegator' ? value : null;
}

/** The news page path (German, for `localizeHref`) narrowed to one app */
export function newsPathOf(app: App): string {
	return `${pathOf('news')}?app=${app}`;
}
