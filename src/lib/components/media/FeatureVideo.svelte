<!--
	@component
	An app's feature video with its own controls. It starts muted once it is on screen, pauses when
	scrolled away and stops on its outro card; it never starts on its own for readers who asked for
	less motion, and once the reader used its controls it is theirs (`#lib/helpers/videoPlayback`).
	`preload="none"`: nothing but the poster loads until it plays.
-->
<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import { getLocale } from '#lib/paraglide/runtime';
	import { videoAutoplay } from '#lib/helpers/videoPlayback';
	import { videoOf } from './videos';
	import type { ScreenshotApp } from './screenshots';

	let {
		app,
		label,
		description
	}: {
		app: ScreenshotApp;
		/** The video's name for screen readers */
		label: string;
		/** What it shows, scene by scene, for screen readers */
		description: string;
	} = $props();

	const sources = $derived(videoOf({ app, locale: getLocale() }));
	const descriptionId = $derived(`${app}-video-description`);

	let video: HTMLVideoElement | undefined = $state();
	let inView = $state(false);
	let ended = $state(false);
	let readerTookOver = $state(false);
	/** What this component last asked of the video, to tell the reader's play and pause from it */
	let asked: 'play' | 'pause' | undefined;

	const action = $derived(
		videoAutoplay({ inView, reducedMotion: prefersReducedMotion.current, ended, readerTookOver })
	);

	$effect(() => {
		if (!video || action === 'leave') return;
		asked = action;
		if (action === 'play') video.play().catch(() => (asked = 'pause'));
		else video.pause();
	});

	/** Watches whether the video is on screen */
	function watch(element: HTMLElement) {
		const visibility = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
			threshold: 0.5
		});
		visibility.observe(element);
		return () => visibility.disconnect();
	}

	function onplay() {
		ended = false;
		if (asked !== 'play') readerTookOver = true;
	}

	function onpause() {
		if (asked !== 'pause' && !video?.ended) readerTookOver = true;
	}

	function onseeking() {
		if (!video?.ended) readerTookOver = true;
	}
</script>

<figure class="screenshot feature-video" {@attach watch}>
	<video
		bind:this={video}
		class="aspect-video w-full"
		controls
		muted
		playsinline
		preload="none"
		poster={sources.poster}
		aria-label={label}
		aria-describedby={descriptionId}
		{onplay}
		{onpause}
		{onseeking}
		onended={() => (ended = true)}
	>
		<source src={sources.webm} type="video/webm" />
		<source src={sources.mp4} type="video/mp4" />
	</video>
	<p id={descriptionId} class="sr-only">{description}</p>
</figure>
