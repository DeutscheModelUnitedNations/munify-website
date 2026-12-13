import { newsList } from '#lib/releases/newsList';
import { releaseSnapshot } from '#lib/releases/snapshot.server';

// Prerendered: runs at build time only, so the release snapshot stays out of the browser
export function load() {
	return { releases: newsList({ releases: releaseSnapshot().releases }) };
}
