import { latestPerApp } from '#lib/releases/parse';
import { releaseSnapshot } from '#lib/releases/snapshot.server';

// Prerendered: runs at build time only, so the release snapshot stays out of the browser
export function load() {
	const snapshot = releaseSnapshot();
	return {
		latest: latestPerApp(snapshot.releases),
		contributors: snapshot.contributors,
		releaseCount: snapshot.releases.length
	};
}
