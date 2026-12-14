import type { Attachment } from 'svelte/attachments';

/** The number shown at `progress` (0–1) of counting up to `to`, easing out towards the end */
export function countedValue({ to, progress }: { to: number; progress: number }) {
	const clamped = Math.min(1, Math.max(0, progress));
	return Math.round(to * (1 - (1 - clamped) ** 3));
}

const DURATION_MS = 1400;

/**
 * Counts a number up from zero once it is scrolled to (`{@attach countUp({ to, format })}`).
 * The prerendered page holds the final number, which it ends on; nothing counts for
 * `prefers-reduced-motion` or above the fold, where the number is simply there.
 */
export function countUp({
	to,
	format
}: {
	to: number;
	format: (value: number) => string;
}): Attachment<HTMLElement> {
	return (element) => {
		if (typeof IntersectionObserver === 'undefined') return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
		const final = element.textContent;
		element.textContent = format(0);
		let frame = 0;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				observer.disconnect();
				const start = performance.now();
				const step = (now: number) => {
					const progress = (now - start) / DURATION_MS;
					element.textContent = format(countedValue({ to, progress }));
					if (progress < 1) frame = requestAnimationFrame(step);
					else element.textContent = final;
				};
				frame = requestAnimationFrame(step);
			},
			{ rootMargin: '0px 0px -10% 0px' }
		);
		observer.observe(element);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			element.textContent = final;
		};
	};
}
