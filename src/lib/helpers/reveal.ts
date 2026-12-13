import type { Attachment } from 'svelte/attachments';

/** Whether an element starts below the visible part of the page (only those are animated) */
export function startsBelowFold({ top, viewportHeight }: { top: number; viewportHeight: number }) {
	return top > viewportHeight * 0.9;
}

/**
 * Lets an element rise in when it is scrolled to (`{@attach reveal}`). It marks the element
 * `data-reveal="hidden"` only when it runs and the element is below the fold, so the prerendered
 * page shows everything without JavaScript. Reduced motion: CSS ignores the marks.
 */
export const reveal: Attachment<HTMLElement> = (element) => {
	if (typeof IntersectionObserver === 'undefined') return;
	const viewportHeight = window.innerHeight;
	if (!startsBelowFold({ top: element.getBoundingClientRect().top, viewportHeight })) return;
	element.dataset.reveal = 'hidden';
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				element.dataset.reveal = 'shown';
				observer.disconnect();
			}
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);
	observer.observe(element);
	return () => observer.disconnect();
};
