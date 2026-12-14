import { describe, expect, it } from 'vitest';
import { markOf } from '@deutschemodelunitednations/munify-brand';
import { chamberPieces, pathOf } from './chamber';

const symbol = pathOf(markOf({ product: 'munify', variant: 'symbol' }).body);

describe('pathOf', () => {
	it('reads the d attribute of the first path', () => {
		expect(pathOf('<path fill-rule="evenodd" d="M0 0 H1 Z"/>')).toBe('M0 0 H1 Z');
	});

	it('is empty without a path', () => {
		expect(pathOf('<rect/>')).toBe('');
	});
});

describe('chamberPieces', () => {
	it('splits the MUNify symbol into five benches and the table', () => {
		const pieces = chamberPieces(symbol);
		expect(pieces).toHaveLength(6);
		expect(pieces.at(-1)).toMatchObject({ dx: 0, dy: 0 });
	});

	it('keeps the open bench and its counter in one piece', () => {
		const counters = chamberPieces(symbol).filter((piece) => piece.d.split('M').length > 2);
		expect(counters).toHaveLength(1);
	});

	it('keeps every subpath of the symbol', () => {
		const joined = chamberPieces(symbol)
			.map((piece) => piece.d)
			.join(' ');
		expect(joined.replace(/\s+/g, ' ')).toBe(symbol.replace(/\s+/g, ' ').trim());
	});

	it('points each bench away from the table', () => {
		const [lowerLeft, left, top] = chamberPieces(symbol);
		expect(lowerLeft.dx).toBeLessThan(0);
		expect(lowerLeft.dy).toBeGreaterThan(0);
		expect(left.dx).toBeLessThan(0);
		expect(top.dy).toBeLessThan(0);
		for (const piece of chamberPieces(symbol).slice(0, -1)) {
			expect(Math.hypot(piece.dx, piece.dy)).toBeCloseTo(1, 2);
		}
	});

	it('is empty for an empty path', () => {
		expect(chamberPieces('')).toEqual([]);
	});
});
