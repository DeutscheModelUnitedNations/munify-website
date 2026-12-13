<!--
	@component
	What a release changed: the organisers' summary in the reader's language when the app's
	release workflow wrote one, else the change list from GitHub (English, marked as such), else a
	note that it was maintenance only.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import type { ChangeKind, Release } from '#lib/releases/parse';

	let { release, limit }: { release: Release; limit?: number } = $props();

	const KINDS: Record<ChangeKind, { label: () => string; icon: string }> = {
		feature: { label: m.changeFeature, icon: 'ph-sparkle' },
		fix: { label: m.changeFix, icon: 'ph-wrench' },
		performance: { label: m.changePerformance, icon: 'ph-lightning' },
		other: { label: m.changeOther, icon: 'ph-arrows-clockwise' }
	};

	const locale = $derived(getLocale() === 'en' ? 'en' : 'de');
	const shown = $derived(limit ? release.changes.slice(0, limit) : release.changes);
	const hidden = $derived(release.changes.length - shown.length);
</script>

{#if release.summary}
	<p class="leading-relaxed">{release.summary[locale]}</p>
{:else if release.changes.length > 0}
	<div class="flex flex-col gap-3">
		<ul class="flex flex-col gap-2" lang="en">
			{#each shown as change, index (index)}
				<li class="flex gap-3">
					<span class="text-accent-blue shrink-0 pt-0.5" title={KINDS[change.kind].label()}>
						<i aria-hidden="true" class="ph-duotone {KINDS[change.kind].icon}"></i>
						<span class="sr-only" lang={locale}>{KINDS[change.kind].label()}:</span>
					</span>
					<span>{change.text}</span>
				</li>
			{/each}
			{#if hidden > 0}
				<li class="text-base-content/70 pl-7">+ {hidden}</li>
			{/if}
		</ul>
		{#if locale === 'de'}
			<p class="text-base-content/70 text-sm">{m.newsChangesInEnglish()}</p>
		{/if}
	</div>
{:else}
	<p class="text-base-content/80">{m.newsMaintenance()}</p>
{/if}
