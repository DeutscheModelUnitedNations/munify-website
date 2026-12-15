/**
 * Turns a GitHub release of CHASE or DELEGATOR into what the site shows: the release notes for
 * organisers the app's release workflow writes (JSON in a comment, `scripts/release-summary/` in
 * the apps), the prose summary older releases carry between markers, the release's change list
 * (pull request titles without authors and links) and GitHub's full list as the changelog.
 *
 * ```
 * <!-- munify-notes-data {"de":{…},"en":{…}} -->
 * <!-- munify-summary:de -->…<!-- /munify-summary:de -->
 * ```
 */

export const APPS = ['chase', 'delegator'] as const;
export type App = (typeof APPS)[number];
export type SummaryLocale = 'de' | 'en';

export type ReleaseChange = { kind: ChangeKind; text: string };
export type ChangeKind = 'feature' | 'fix' | 'performance' | 'other';

export type NotesItem = {
	kind: 'new' | 'improved';
	title: string;
	/** How it worked until this release, for changes that alter how people work */
	before: string | null;
	text: string;
};
export type NotesGroup = { audience: string; items: NotesItem[] };
/** One locale's release notes: what the release is about, features by audience, fixes */
export type Notes = { focus: string; groups: NotesGroup[]; fixes: string[] };

/** One pull request of GitHub's generated list, as GitHub titled it */
export type ChangelogEntry = { title: string; url: string | null };
export type ChangelogGroup = { category: string | null; entries: ChangelogEntry[] };

export type Release = {
	app: App;
	version: string;
	/** ISO date (day) the release was published */
	date: string;
	url: string;
	notes: Record<SummaryLocale, Notes> | null;
	summary: Record<SummaryLocale, string> | null;
	changes: ReleaseChange[];
	changelog: ChangelogGroup[];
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

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isStrings(value: unknown): value is string[] {
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isNotesItem(value: unknown): value is NotesItem {
	return (
		isObject(value) &&
		(value.kind === 'new' || value.kind === 'improved') &&
		typeof value.title === 'string' &&
		(value.before === null || typeof value.before === 'string') &&
		typeof value.text === 'string'
	);
}

function isNotesGroup(value: unknown): value is NotesGroup {
	return (
		isObject(value) &&
		typeof value.audience === 'string' &&
		Array.isArray(value.items) &&
		value.items.every(isNotesItem)
	);
}

function isNotes(value: unknown): value is Notes {
	return (
		isObject(value) &&
		typeof value.focus === 'string' &&
		value.focus.trim() !== '' &&
		Array.isArray(value.groups) &&
		value.groups.every(isNotesGroup) &&
		isStrings(value.fixes)
	);
}

/** Release notes of both locales, or null unless both are well formed */
export function localizedNotesOf(value: unknown): Record<SummaryLocale, Notes> | null {
	if (!isObject(value) || !isNotes(value.de) || !isNotes(value.en)) return null;
	return { de: value.de, en: value.en };
}

function changelogEntryOf(value: unknown): ChangelogEntry[] {
	if (!isObject(value) || typeof value.title !== 'string') return [];
	return [{ title: value.title, url: typeof value.url === 'string' ? value.url : null }];
}

function changelogGroupOf(value: unknown): ChangelogGroup[] {
	if (!isObject(value)) return [];
	const entries = Array.isArray(value.entries) ? value.entries.flatMap(changelogEntryOf) : [];
	return [{ category: typeof value.category === 'string' ? value.category : null, entries }];
}

/** A changelog from the snapshot; what is not one (a former snapshot lacks it) reads as empty */
export function changelogFrom(value: unknown): ChangelogGroup[] {
	return Array.isArray(value) ? value.flatMap(changelogGroupOf) : [];
}

const NOTES_DATA = /<!--\s*munify-notes-data\s+([\s\S]*?)\s*-->/;

/** The release notes the app's release workflow wrote, or null without (well-formed) ones */
export function notesOf(body: string): Record<SummaryLocale, Notes> | null {
	const data = NOTES_DATA.exec(body)?.[1];
	if (!data) return null;
	try {
		return localizedNotesOf(JSON.parse(data));
	} catch {
		return null;
	}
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

/** The lines of the "What's Changed" section */
function changedLinesOf(body: string): string[] {
	const start = body.search(/^##\s+What'?s Changed/m);
	if (start < 0) return [];
	// The section (with category headings `###` inside) ends at the next `##`: "New Contributors"
	const [, ...lines] = body.slice(start).split('\n');
	const end = lines.findIndex((line) => /^##?\s/.test(line));
	return end < 0 ? lines : lines.slice(0, end);
}

/** The changes listed under "What's Changed" */
export function changesOf(body: string): ReleaseChange[] {
	return changedLinesOf(body)
		.map(changeOf)
		.filter((change) => change !== null);
}

/**
 * Every pull request listed under "What's Changed", by GitHub's category headings (without their
 * emoji), titled as GitHub lists them but without authors
 */
export function changelogOf(body: string): ChangelogGroup[] {
	const groups: ChangelogGroup[] = [];
	for (const line of changedLinesOf(body)) {
		const heading = /^###\s+(.*)$/.exec(line)?.[1];
		if (heading !== undefined) {
			groups.push({ category: heading.replace(/^[^\p{L}]+/u, '').trim() || null, entries: [] });
			continue;
		}
		const item = /^\s*[*-]\s+(.*)$/.exec(line)?.[1];
		if (!item) continue;
		const url = /\s+in\s+(https?:\/\/\S+)\s*$/.exec(item)?.[1] ?? null;
		const title = item
			.replace(/\s+in\s+https?:\/\/\S+\s*$/, '')
			.replace(/\s+by\s+@[\w[\]-]+(?:(?:,\s*|\s+and\s+|\s+with\s+)@[\w[\]-]+)*\s*$/, '')
			.trim();
		if (!title) continue;
		let group = groups.at(-1);
		if (!group) {
			group = { category: null, entries: [] };
			groups.push(group);
		}
		group.entries.push({ title, url });
	}
	return groups.filter((group) => group.entries.length > 0);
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
		notes: notesOf(body),
		summary: summaryOf(body),
		changes: changesOf(body),
		changelog: changelogOf(body)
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
