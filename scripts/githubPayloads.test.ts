import { describe, expect, it } from 'vitest';
import { humanLogins, isGithubRelease } from './githubPayloads';

describe('isGithubRelease', () => {
	it('accepts an entry with tag and url', () => {
		expect(isGithubRelease({ tag_name: 'v1.0.0', html_url: 'https://x' })).toBe(true);
	});

	it.each([null, 'v1', {}, { tag_name: 'v1' }, { tag_name: 1, html_url: 'https://x' }])(
		'refuses %j',
		(value) => {
			expect(isGithubRelease(value)).toBe(false);
		}
	);
});

describe('humanLogins', () => {
	it('keeps users and drops bots and malformed entries', () => {
		expect(
			humanLogins([
				{ login: 'ada', type: 'User' },
				{ login: 'renovate[bot]', type: 'Bot' },
				{ login: 'sneaky[bot]', type: 'User' },
				{ login: 'org', type: 'Organization' },
				null,
				{ login: 'no-type' }
			])
		).toEqual(['ada']);
	});

	it('answers nothing for a non-list', () => {
		expect(humanLogins({ message: 'rate limited' })).toEqual([]);
	});
});
