<!--
	@component
	One app on the homepage (sections 3 and 4): number, symbol and name, headline, lead, features,
	availability note, links, the feature video and screenshots below it. `mirrored` puts the media
	first on wide screens.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { m } from '#lib/paraglide/messages';
	import { reveal } from '#lib/helpers/reveal';
	import AppMark from '#lib/components/brand/AppMark.svelte';
	import FeatureVideo from '#lib/components/media/FeatureVideo.svelte';
	import ShotGallery from '#lib/components/media/ShotGallery.svelte';

	type Shot = { name: string; alt: string };

	let {
		product,
		number,
		title,
		lead,
		features,
		openLabel,
		href,
		manual,
		selfHostHref,
		selfHostLabel,
		video,
		shots,
		mirrored = false,
		ground,
		availability
	}: {
		product: 'chase' | 'delegator';
		number: string;
		title: string;
		lead: string;
		features: string[];
		openLabel: string;
		href: string;
		manual: string;
		selfHostHref: string;
		selfHostLabel: string;
		/** The feature video's name and its description for screen readers */
		video: { label: string; description: string };
		/** Small below the video; a click enlarges them */
		shots: Shot[];
		mirrored?: boolean;
		ground: 'paper' | 'plain';
		availability: Snippet;
	} = $props();
</script>

<section id={product} class="ground-{ground} scroll-mt-4">
	<div
		class="container-site grid items-center gap-14 py-24 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] {mirrored
			? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
			: ''}"
	>
		<div class="reveal-stagger flex flex-col gap-6 {mirrored ? 'lg:order-2' : ''}" {@attach reveal}>
			<span class="text-accent-blue text-xl font-light tracking-[0.06em]">{number}</span>
			<AppMark {product} size="xl" heading="h2" />
			<p class="text-accent-blue text-4xl leading-tight font-light">{title}</p>
			<p class="text-lg leading-relaxed">{lead}</p>
			<ul class="grid gap-x-6 gap-y-3 sm:grid-cols-2">
				{#each features as feature (feature)}
					<li class="flex gap-3">
						<span class="accent-stripe mt-2.5 !h-1 !w-3 shrink-0" aria-hidden="true"></span>
						<span>{feature}</span>
					</li>
				{/each}
			</ul>
			<div
				class="text-base-content/80 border-l-4 border-[var(--color-accent)] pl-4 leading-relaxed"
			>
				{@render availability()}
			</div>
			<div class="flex flex-wrap items-center gap-3">
				<a {href} class="btn btn-primary btn-lg">{openLabel}</a>
				<a href={manual} class="btn btn-outline btn-lg">
					<i aria-hidden="true" class="ph-duotone ph-book-open"></i>{m.manual()}
				</a>
				<a href={selfHostHref} class="link px-2">{selfHostLabel}</a>
			</div>
		</div>
		<div class="flex flex-col gap-6 {mirrored ? 'lg:order-1' : ''}" {@attach reveal}>
			<FeatureVideo app={product} label={video.label} description={video.description} />
			<ShotGallery app={product} {shots} />
		</div>
	</div>
</section>
