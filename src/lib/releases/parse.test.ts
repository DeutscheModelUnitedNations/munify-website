import { describe, expect, it } from 'vitest';
import {
	byNewest,
	changeOf,
	changelogFrom,
	changelogOf,
	changesOf,
	localizedNotesOf,
	notesOf,
	latestPerApp,
	releaseOf,
	summaryOf,
	versionOf,
	type Release
} from './parse';

const BODY = `<div align="center"># MUNify Delegator \`v2.15.13\`</div>

<!-- munify-summary:de -->
Korrekturentwürfe verschwinden jetzt mit ihrem Papier.
<!-- /munify-summary:de -->
<!-- munify-summary:en -->
Review drafts now go with their paper.
<!-- /munify-summary:en -->

## What's Changed
### 🐛 Bug Fixes
* fix (papers): announce review drafts removed with a deleted paper by @Strehk in https://github.com/x/y/pull/827
* feat: speakers list timer by @someone in https://github.com/x/y/pull/1
* deps: bump svelte by @dependabot[bot] in https://github.com/x/y/pull/2
* chore (deps): bump vite in https://github.com/x/y/pull/3
* perf (grid): faster tables

## New Contributors
* @newbie made their first contribution in https://github.com/x/y/pull/4

**Full Changelog**: https://github.com/x/y/compare/v2.15.12...v2.15.13`;

describe('summaryOf', () => {
	it('reads both locales between the markers', () => {
		expect(summaryOf(BODY)).toEqual({
			de: 'Korrekturentwürfe verschwinden jetzt mit ihrem Papier.',
			en: 'Review drafts now go with their paper.'
		});
	});

	it('is null when a locale is missing or empty', () => {
		expect(summaryOf('<!-- munify-summary:de -->x<!-- /munify-summary:de -->')).toBeNull();
		expect(
			summaryOf(
				'<!-- munify-summary:de --> <!-- /munify-summary:de --><!-- munify-summary:en -->y<!-- /munify-summary:en -->'
			)
		).toBeNull();
	});
});

const NOTES = {
	de: {
		focus: 'Diese Version konzentriert sich auf Abstimmungen.',
		groups: [
			{
				audience: 'Für Vorsitzende',
				items: [
					{
						kind: 'new',
						title: 'Namentliche Abstimmungen',
						before: 'Es gab nur offene Abstimmungen.',
						text: 'Ihr ruft jede Delegation auf.'
					}
				]
			}
		],
		fixes: ['Der Timer läuft wieder genau.']
	},
	en: {
		focus: 'This version focuses on votes.',
		groups: [
			{
				audience: 'For chairs',
				items: [{ kind: 'improved', title: 'Roll-call votes', before: null, text: 'Call each.' }]
			}
		],
		fixes: []
	}
};

/** As the apps' release workflow writes it: JSON never spelling `--` */
const notesComment = (value: unknown) =>
	`<!-- munify-notes-data ${JSON.stringify(value).replaceAll('--', '-\\u002d')} -->`;

describe('notesOf', () => {
	it('reads the notes of both locales from their comment', () => {
		expect(notesOf(`intro\n${notesComment(NOTES)}\nrest`)).toEqual(NOTES);
	});

	it('reads text that contained a double hyphen', () => {
		const tricky = { ...NOTES, en: { ...NOTES.en, focus: 'a --> b' } };
		expect(notesOf(notesComment(tricky))?.en.focus).toBe('a --> b');
	});

	it('is null without the comment, for broken JSON and for a malformed locale', () => {
		expect(notesOf(BODY)).toBeNull();
		expect(notesOf('<!-- munify-notes-data {"de": -->')).toBeNull();
		expect(notesOf(notesComment({ de: NOTES.de }))).toBeNull();
		expect(notesOf(notesComment({ ...NOTES, en: { ...NOTES.en, focus: ' ' } }))).toBeNull();
		const badItem = { ...NOTES.en, groups: [{ audience: 'x', items: [{ kind: 'other' }] }] };
		expect(notesOf(notesComment({ ...NOTES, en: badItem }))).toBeNull();
	});

	it('checks values from the snapshot the same way', () => {
		expect(localizedNotesOf(NOTES)).toEqual(NOTES);
		expect(localizedNotesOf(null)).toBeNull();
		expect(localizedNotesOf({ de: NOTES.de, en: { ...NOTES.en, fixes: [1] } })).toBeNull();
	});
});

describe('changelogOf', () => {
	it('lists every pull request by category, without authors', () => {
		expect(changelogOf(BODY)).toEqual([
			{
				category: 'Bug Fixes',
				entries: [
					{
						title: 'fix (papers): announce review drafts removed with a deleted paper',
						url: 'https://github.com/x/y/pull/827'
					},
					{ title: 'feat: speakers list timer', url: 'https://github.com/x/y/pull/1' },
					{ title: 'deps: bump svelte', url: 'https://github.com/x/y/pull/2' },
					{ title: 'chore (deps): bump vite', url: 'https://github.com/x/y/pull/3' },
					{ title: 'perf (grid): faster tables', url: null }
				]
			}
		]);
	});

	it('puts entries before any heading in a group without category and drops empty groups', () => {
		expect(
			changelogOf("## What's Changed\n* feat: a in https://x/1\n### 🚀 Features\n## Next")
		).toEqual([{ category: null, entries: [{ title: 'feat: a', url: 'https://x/1' }] }]);
	});

	it('is empty without the section', () => {
		expect(changelogOf('# Notes')).toEqual([]);
	});
});

describe('changelogFrom', () => {
	it('keeps well-formed groups and entries and drops the rest', () => {
		expect(
			changelogFrom([
				{ category: 'Features', entries: [{ title: 'feat: a', url: 'https://x/1' }, { url: 'x' }] },
				{ category: 3, entries: [{ title: 'fix: b', url: 7 }] },
				{ entries: 'none' },
				'junk'
			])
		).toEqual([
			{ category: 'Features', entries: [{ title: 'feat: a', url: 'https://x/1' }] },
			{ category: null, entries: [{ title: 'fix: b', url: null }] },
			{ category: null, entries: [] }
		]);
		expect(changelogFrom(undefined)).toEqual([]);
	});
});

describe('changeOf', () => {
	it('drops authors, links and the conventional prefix', () => {
		expect(
			changeOf(
				'* fix (papers): announce removed drafts by @Strehk in https://github.com/x/y/pull/1'
			)
		).toEqual({ kind: 'fix', text: 'Announce removed drafts' });
		expect(changeOf('- feat: timer')).toEqual({ kind: 'feature', text: 'Timer' });
		expect(changeOf('* perf (grid): faster')).toEqual({ kind: 'performance', text: 'Faster' });
		expect(
			changeOf('* fix: suppress CVEs by @m1212e with @Copilot in https://github.com/x/y/pull/5')
		).toEqual({ kind: 'fix', text: 'Suppress CVEs' });
		expect(changeOf('* feat: grid by @a, @b and @c')).toEqual({ kind: 'feature', text: 'Grid' });
		expect(changeOf('* Plain title in https://github.com/x/y/pull/4')).toEqual({
			kind: 'other',
			text: 'Plain title'
		});
	});

	it('leaves out dependency bumps, chores and non-bullets', () => {
		expect(changeOf('* deps: bump svelte by @dependabot[bot] in https://x')).toBeNull();
		expect(changeOf('* chore (deps): bump vite')).toBeNull();
		expect(changeOf('* ci: cache')).toBeNull();
		expect(changeOf('### 🐛 Bug Fixes')).toBeNull();
		expect(changeOf('* fix:')).toBeNull();
	});
});

describe('changesOf', () => {
	it('lists the changes below "What\'s Changed"', () => {
		expect(changesOf(BODY)).toEqual([
			{ kind: 'fix', text: 'Announce review drafts removed with a deleted paper' },
			{ kind: 'feature', text: 'Speakers list timer' },
			{ kind: 'performance', text: 'Faster tables' }
		]);
	});

	it('is empty without that section', () => {
		expect(changesOf('* fix: something')).toEqual([]);
	});
});

describe('releaseOf', () => {
	const base = {
		tag_name: 'v2.15.13',
		html_url: 'https://github.com/x/y/releases/tag/v2.15.13',
		published_at: '2026-12-12T12:01:13Z',
		body: BODY
	};

	it('maps a published release', () => {
		expect(releaseOf({ app: 'delegator', release: base })).toMatchObject({
			app: 'delegator',
			version: '2.15.13',
			date: '2026-12-12',
			url: base.html_url
		});
	});

	it('skips drafts, prereleases and unpublished releases', () => {
		expect(releaseOf({ app: 'chase', release: { ...base, draft: true } })).toBeNull();
		expect(releaseOf({ app: 'chase', release: { ...base, prerelease: true } })).toBeNull();
		expect(releaseOf({ app: 'chase', release: { ...base, published_at: null } })).toBeNull();
	});

	it('copes with an empty body', () => {
		expect(releaseOf({ app: 'chase', release: { ...base, body: null } })).toMatchObject({
			notes: null,
			summary: null,
			changes: [],
			changelog: []
		});
	});
});

describe('ordering', () => {
	const release = (app: Release['app'], version: string, date: string): Release => ({
		app,
		version,
		date,
		url: '',
		notes: null,
		summary: null,
		changes: [],
		changelog: []
	});

	it('sorts newest first, the higher version first on one day', () => {
		const sorted = [
			release('chase', '3.2.4', '2026-11-01'),
			release('chase', '3.2.10', '2026-11-10'),
			release('chase', '3.2.9', '2026-11-10')
		].sort(byNewest);
		expect(sorted.map((entry) => entry.version)).toEqual(['3.2.10', '3.2.9', '3.2.4']);
	});

	it('picks the newest release of each app', () => {
		const latest = latestPerApp([
			release('delegator', '2.15.12', '2026-12-01'),
			release('chase', '3.2.5', '2026-11-10'),
			release('delegator', '2.15.13', '2026-12-12')
		]);
		expect(latest.map((entry) => `${entry.app}@${entry.version}`)).toEqual([
			'chase@3.2.5',
			'delegator@2.15.13'
		]);
	});

	it('strips the tag prefix', () => {
		expect(versionOf('v1.2.3')).toBe('1.2.3');
		expect(versionOf('1.2.3')).toBe('1.2.3');
	});
});
