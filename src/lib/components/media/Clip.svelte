<!--
	@component
	A short recording of an app, muted and looping. Like `Screenshot`, the light and the dark
	recording are both in the HTML and CSS shows the one of the theme; only that one loads
	(`preload="none"` until it plays) and runs, and only while it is on screen. Readers who asked
	for less motion see the poster until they press play; the button pauses for everyone.
-->
<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import { clipShouldPlay } from '#lib/helpers/clipPlayback';
	import { clipOf } from './clips';
	import type { ScreenshotApp } from './screenshots';

	let {
		app,
		name,
		label,
		class: className = ''
	}: {
		app: ScreenshotApp;
		name: string;
		/** What the recording shows, for screen readers */
		label: string;
		class?: string;
	} = $props();

	const variants = $derived(
		(['light', 'dark'] as const).map((theme) => ({
			theme,
			...clipOf({ app, name, locale: getLocale(), theme })
		}))
	);

	let inView = $state(false);
	let choice: 'play' | 'pause' | undefined = $state();
	let running = $state(false);
	let videos: HTMLVideoElement[] = $state([]);

	const play = $derived(
		clipShouldPlay({ inView, reducedMotion: prefersReducedMotion.current, choice })
	);

	/** Runs the recording of the current theme when it should, pauses every other */
	function sync() {
		let started = false;
		for (const video of videos) {
			const shown = video.offsetParent !== null;
			if (play && shown) {
				started = true;
				video.play().catch(() => (running = false));
			} else video.pause();
		}
		running = started;
	}

	$effect(sync);

	/** Watches whether the clip is on screen and follows theme switches */
	function watch(figure: HTMLElement) {
		const visibility = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
			threshold: 0.4
		});
		visibility.observe(figure);
		const theme = new MutationObserver(sync);
		theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
		return () => {
			visibility.disconnect();
			theme.disconnect();
		};
	}

	function toggle() {
		choice = running ? 'pause' : 'play';
	}
</script>

<figure class="clip screenshot relative {className}" {@attach watch}>
	{#each variants as variant, index (variant.theme)}
		<video
			bind:this={videos[index]}
			class="screenshot-{variant.theme} w-full"
			muted
			loop
			playsinline
			preload="none"
			poster={variant.poster}
			aria-label={label}
		>
			<source src={variant.webm} type="video/webm" />
			<source src={variant.mp4} type="video/mp4" />
		</video>
	{/each}
	<button
		type="button"
		class="btn btn-sm btn-square btn-neutral absolute right-3 bottom-3"
		aria-pressed={running}
		aria-label={m.clipPlay()}
		onclick={toggle}
	>
		<i aria-hidden="true" class="ph-fill {running ? 'ph-pause' : 'ph-play'}"></i>
	</button>
</figure>
