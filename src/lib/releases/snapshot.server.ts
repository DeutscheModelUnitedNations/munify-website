import { changelogFrom, localizedNotesOf, type Release } from './parse';
import snapshot from '#lib/data/releases.json';

/**
 * The committed release snapshot. Server only (`.server`): the pages that show releases read it
 * in their prerendered `load`, so the 100 KB of JSON never reaches the browser.
 */

export type ReleaseSnapshot = {
	/** Day of the last successful fetch */
	fetchedAt: string;
	/** People (not bots) who contributed to CHASE or DELEGATOR */
	contributors: number;
	/** Newest first */
	releases: Release[];
};

/** The committed snapshot `scripts/fetchReleases.ts` refreshes */
export function releaseSnapshot(): ReleaseSnapshot {
	return {
		fetchedAt: snapshot.fetchedAt,
		contributors: snapshot.contributors,
		releases: snapshot.releases.map((release) => ({
			...release,
			app: release.app === 'chase' ? 'chase' : 'delegator',
			notes: localizedNotesOf('notes' in release ? release.notes : null),
			summary: release.summary,
			changes: release.changes.map((change) => ({
				text: change.text,
				kind:
					change.kind === 'feature' || change.kind === 'fix' || change.kind === 'performance'
						? change.kind
						: 'other'
			})),
			changelog: changelogFrom('changelog' in release ? release.changelog : [])
		}))
	};
}
