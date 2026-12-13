import { describe, expect, it } from 'vitest';
import { pageTitle } from './seo';

describe('pageTitle', () => {
	it('puts the page before the site name', () => {
		expect(pageTitle({ page: 'Impressum' })).toBe('Impressum – MUNify');
	});

	it('gives the home page the site name and its claim', () => {
		expect(pageTitle({ claim: 'Von der Anmeldung bis zur Abstimmung' })).toBe(
			'MUNify – Von der Anmeldung bis zur Abstimmung'
		);
	});

	it('falls back to the site name alone', () => {
		expect(pageTitle({})).toBe('MUNify');
	});
});
