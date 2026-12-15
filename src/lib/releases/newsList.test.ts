import { describe, expect, it } from 'vitest';
import { appFilterOf, hasNews, newsList, newsPathOf } from './newsList';
import type { Release } from './parse';

const release = (app: Release['app'], version: string, news: boolean): Release => ({
	app,
	version,
	date: '2026-01-01',
	url: '',
	notes: null,
	summary: null,
	changes: news ? [{ kind: 'fix', text: 'x' }] : [],
	changelog: []
});

describe('hasNews', () => {
	it('needs release notes, a summary or a change', () => {
		expect(hasNews(release('chase', '1', false))).toBe(false);
		expect(hasNews(release('chase', '1', true))).toBe(true);
		expect(hasNews({ ...release('chase', '1', false), summary: { de: 'a', en: 'b' } })).toBe(true);
		const notes = { focus: 'x', groups: [], fixes: [] };
		expect(hasNews({ ...release('chase', '1', false), notes: { de: notes, en: notes } })).toBe(
			true
		);
	});
});

describe('newsList', () => {
	it('keeps the newest releases with news per app, in the given order', () => {
		const releases = [
			release('delegator', '3', true),
			release('chase', '3', true),
			release('delegator', '2', false),
			release('delegator', '1', true),
			release('chase', '2', true),
			release('chase', '1', true)
		];
		expect(
			newsList({ releases, perApp: 2 }).map((entry) => `${entry.app}${entry.version}`)
		).toEqual(['delegator3', 'chase3', 'delegator1', 'chase2']);
	});
});

describe('appFilterOf', () => {
	it('accepts only the app names', () => {
		expect(appFilterOf('chase')).toBe('chase');
		expect(appFilterOf('delegator')).toBe('delegator');
		expect(appFilterOf('x')).toBeNull();
		expect(appFilterOf(null)).toBeNull();
	});
});

describe('newsPathOf', () => {
	it('narrows the news page to one app, read back by appFilterOf', () => {
		expect(newsPathOf('chase')).toBe('/neuigkeiten?app=chase');
		const query = new URL(newsPathOf('delegator'), 'https://munify.cloud').searchParams;
		expect(appFilterOf(query.get('app'))).toBe('delegator');
	});
});
