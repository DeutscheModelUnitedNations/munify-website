import { afterEach, describe, expect, it, vi } from 'vitest';
import { reveal, startsBelowFold } from './reveal';

describe('startsBelowFold', () => {
	it('is true only for elements starting below 90 % of the viewport', () => {
		expect(startsBelowFold({ top: 100, viewportHeight: 800 })).toBe(false);
		expect(startsBelowFold({ top: 721, viewportHeight: 800 })).toBe(true);
	});
});

describe('reveal', () => {
	let callback: IntersectionObserverCallback = () => {};
	const disconnect = vi.fn();

	afterEach(() => {
		vi.unstubAllGlobals();
		disconnect.mockReset();
	});

	function stubObserver() {
		vi.stubGlobal(
			'IntersectionObserver',
			vi.fn(function (
				this: { observe: () => void; disconnect: () => void },
				cb: IntersectionObserverCallback
			) {
				callback = cb;
				this.observe = () => {};
				this.disconnect = disconnect;
			})
		);
	}

	function elementAt(top: number) {
		const element = document.createElement('div');
		element.getBoundingClientRect = () => DOMRect.fromRect({ x: 0, y: top, width: 10, height: 10 });
		return element;
	}

	it('leaves elements in view alone', () => {
		stubObserver();
		const element = elementAt(10);
		reveal(element);
		expect(element.dataset.reveal).toBeUndefined();
	});

	it('hides elements below the fold until they intersect', () => {
		stubObserver();
		const element = elementAt(5000);
		const cleanup = reveal(element);
		expect(element.dataset.reveal).toBe('hidden');
		callback([{ isIntersecting: false } as IntersectionObserverEntry], {} as IntersectionObserver);
		expect(element.dataset.reveal).toBe('hidden');
		callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
		expect(element.dataset.reveal).toBe('shown');
		expect(disconnect).toHaveBeenCalled();
		if (typeof cleanup === 'function') cleanup();
	});

	it('does nothing without IntersectionObserver', () => {
		vi.stubGlobal('IntersectionObserver', undefined);
		const element = elementAt(5000);
		reveal(element);
		expect(element.dataset.reveal).toBeUndefined();
	});
});
