import { describe, expect, it } from 'vitest';
import { formatDay } from './dates';

describe('formatDay', () => {
	it('writes the day in the reader’s language', () => {
		expect(formatDay({ day: '2026-12-12', locale: 'de' })).toBe('12. Dezember 2026');
		expect(formatDay({ day: '2026-12-12', locale: 'en' })).toBe('12 December 2026');
	});

	it('returns what it cannot read unchanged', () => {
		expect(formatDay({ day: 'soon', locale: 'de' })).toBe('soon');
	});
});
