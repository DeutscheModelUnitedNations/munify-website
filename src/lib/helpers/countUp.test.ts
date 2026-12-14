import { afterEach, describe, expect, it, vi } from 'vitest';
import { countUp, countedValue } from './countUp';

describe('countedValue', () => {
	it('starts at zero and ends on the number', () => {
		expect(countedValue({ to: 800, progress: 0 })).toBe(0);
		expect(countedValue({ to: 800, progress: 1 })).toBe(800);
	});

	it('eases out: past half the number at half the time', () => {
		expect(countedValue({ to: 800, progress: 0.5 })).toBe(700);
	});

	it('clamps progress outside 0–1', () => {
		expect(countedValue({ to: 3, progress: -1 })).toBe(0);
		expect(countedValue({ to: 3, progress: 2 })).toBe(3);
	});
});

describe('countUp', () => {
	const format = (value: number) => `${value}+`;

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	function element({ top }: { top: number }) {
		const node = document.createElement('dd');
		node.textContent = '800+';
		node.getBoundingClientRect = () => DOMRect.fromRect({ x: 0, y: top, width: 10, height: 10 });
		return node;
	}

	function stub({ reduce }: { reduce: boolean }) {
		let callback: IntersectionObserverCallback = () => {};
		vi.stubGlobal('matchMedia', () => ({ matches: reduce }));
		vi.stubGlobal(
			'IntersectionObserver',
			vi.fn(function (
				this: { observe: () => void; disconnect: () => void },
				cb: IntersectionObserverCallback
			) {
				callback = cb;
				this.observe = () => {};
				this.disconnect = () => {};
			})
		);
		vi.stubGlobal('innerHeight', 800);
		return {
			intersect: () =>
				callback(
					[{ isIntersecting: true } as IntersectionObserverEntry],
					{} as IntersectionObserver
				)
		};
	}

	it('leaves the number alone for reduced motion', () => {
		stub({ reduce: true });
		const node = element({ top: 2000 });
		countUp({ to: 800, format })(node);
		expect(node.textContent).toBe('800+');
	});

	it('leaves numbers above the fold alone', () => {
		stub({ reduce: false });
		const node = element({ top: 100 });
		countUp({ to: 800, format })(node);
		expect(node.textContent).toBe('800+');
	});

	it('starts at zero below the fold and restores the number when removed', () => {
		const { intersect } = stub({ reduce: false });
		vi.stubGlobal(
			'requestAnimationFrame',
			vi.fn(() => 1)
		);
		vi.stubGlobal('cancelAnimationFrame', vi.fn());
		const node = element({ top: 2000 });
		const cleanup = countUp({ to: 800, format })(node);
		expect(node.textContent).toBe('0+');
		intersect();
		expect(requestAnimationFrame).toHaveBeenCalled();
		if (typeof cleanup === 'function') cleanup();
		expect(node.textContent).toBe('800+');
	});
});
