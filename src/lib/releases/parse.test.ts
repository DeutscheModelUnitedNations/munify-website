import { describe, expect, it } from 'vitest';
import {
	byNewest,
	changeOf,
	changesOf,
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
			summary: null,
			changes: []
		});
	});
});

describe('ordering', () => {
	const release = (app: Release['app'], version: string, date: string): Release => ({
		app,
		version,
		date,
		url: '',
		summary: null,
		changes: []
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
