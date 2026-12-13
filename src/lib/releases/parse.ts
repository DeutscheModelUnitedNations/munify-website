/**
 * Turns a GitHub release of CHASE or DELEGATOR into what the site shows: the summary for
 * organisers the app's release workflow writes between markers, and otherwise the release's
 * change list (pull request titles without authors and links).
 *
 * ```
 * <!-- munify-summary:de -->…<!-- /munify-summary:de -->
 * <!-- munify-summary:en -->…<!-- /munify-summary:en -->
 * ```
 */

export const APPS = ['chase', 'delegator'] as const;
export type App = (typeof APPS)[number];
export type SummaryLocale = 'de' | 'en';

export type ReleaseChange = { kind: ChangeKind; text: string };
export type ChangeKind = 'feature' | 'fix' | 'performance' | 'other';

export type Release = {
	app: App;
	version: string;
	/** ISO date (day) the release was published */
	date: string;
	url: string;
	summary: Record<SummaryLocale, string> | null;
	changes: ReleaseChange[];
};

/** The fields of a GitHub release the site reads */
export type GithubRelease = {
	tag_name: string;
	name?: string | null;
	html_url: string;
	published_at: string | null;
	draft?: boolean;
	prerelease?: boolean;
	body?: string | null;
};

const SUMMARY = (locale: SummaryLocale) =>
	new RegExp(
		`<!--\\s*munify-summary:${locale}\\s*-->([\\s\\S]*?)<!--\\s*/munify-summary:${locale}\\s*-->`
	);

/** The summaries of both locales, or null when one is missing or empty */
export function summaryOf(body: string): Record<SummaryLocale, string> | null {
	const de = SUMMARY('de').exec(body)?.[1]?.trim();
	const en = SUMMARY('en').exec(body)?.[1]?.trim();
	return de && en ? { de, en } : null;
}

const CONVENTIONAL = /^(\w+)\s*(?:\(([^)]*)\))?\s*!?:\s*/;

function kindOf(type: string): ChangeKind {
	if (type === 'feat') return 'feature';
	if (type === 'fix') return 'fix';
	if (type === 'perf') return 'performance';
	return 'other';
}

/**
 * One bullet of GitHub's generated notes (`* feat (papers): … by @x in https://…/pull/1`) as a
 * change. Dependency bumps and bot entries are left out: they mean nothing to organisers.
 */
export function changeOf(line: string): ReleaseChange | null {
	const item = /^\s*[*-]\s+(.*)$/.exec(line)?.[1];
	if (!item) return null;
	const withoutCredits = item
		.replace(/\s+by\s+@[\w[\]-]+(?:(?:,\s*|\s+and\s+|\s+with\s+)@[\w[\]-]+)*(\s+in\s+\S+)?\s*$/, '')
		.replace(/\s+in\s+https?:\/\/\S+\s*$/, '')
		.trim();
	if (/^(deps|chore\s*\(deps|build\s*\(deps)/i.test(withoutCredits)) return null;
	if (/^\*\*Full Changelog\*\*/.test(withoutCredits)) return null;
	const conventional = CONVENTIONAL.exec(withoutCredits);
	const type = conventional?.[1]?.toLowerCase() ?? '';
	if (['deps', 'chore', 'ci', 'build', 'test', 'refactor', 'style'].includes(type)) return null;
	const text = conventional ? withoutCredits.slice(conventional[0].length) : withoutCredits;
	if (!text) return null;
	return { kind: kindOf(type), text: text.charAt(0).toUpperCase() + text.slice(1) };
}

/** The changes listed under "What's Changed" */
export function changesOf(body: string): ReleaseChange[] {
	const start = body.search(/^##\s+What'?s Changed/m);
	if (start < 0) return [];
	// The section (with category headings `###` inside) ends at the next `##`: "New Contributors"
	const [, ...lines] = body.slice(start).split('\n');
	const end = lines.findIndex((line) => /^##?\s/.test(line));
	return (end < 0 ? lines : lines.slice(0, end)).map(changeOf).filter((change) => change !== null);
}

export function versionOf(tag: string): string {
	return tag.replace(/^v/, '');
}

export function releaseOf({ app, release }: { app: App; release: GithubRelease }): Release | null {
	if (release.draft || release.prerelease || !release.published_at) return null;
	const body = release.body ?? '';
	return {
		app,
		version: versionOf(release.tag_name),
		date: release.published_at.slice(0, 10),
		url: release.html_url,
		summary: summaryOf(body),
		changes: changesOf(body)
	};
}

/** Newest first; on the same day the higher version first */
export function byNewest(a: Release, b: Release): number {
	if (a.date !== b.date) return a.date < b.date ? 1 : -1;
	return b.version.localeCompare(a.version, 'en', { numeric: true });
}

/** The newest release of each app */
export function latestPerApp(releases: readonly Release[]): Release[] {
	return APPS.map(
		(app) => [...releases].filter((release) => release.app === app).sort(byNewest)[0]
	).filter((release) => release !== undefined);
}
