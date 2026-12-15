<!--
	@component
	A release's change list from GitHub (English, marked as such), for releases without notes or
	summary.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import type { ChangeKind, ReleaseChange } from '#lib/releases/parse';

	let {
		changes,
		limit,
		locale
	}: { changes: ReleaseChange[]; limit?: number; locale: 'de' | 'en' } = $props();

	const KINDS: Record<ChangeKind, { label: () => string; icon: string }> = {
		feature: { label: m.changeFeature, icon: 'ph-sparkle' },
		fix: { label: m.changeFix, icon: 'ph-wrench' },
		performance: { label: m.changePerformance, icon: 'ph-lightning' },
		other: { label: m.changeOther, icon: 'ph-arrows-clockwise' }
	};

	const shown = $derived(limit ? changes.slice(0, limit) : changes);
</script>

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
		{#if changes.length > shown.length}
			<li class="text-base-content/70 pl-7">+ {changes.length - shown.length}</li>
		{/if}
	</ul>
	{#if locale === 'de'}
		<p class="text-base-content/70 text-sm">{m.newsChangesInEnglish()}</p>
	{/if}
</div>
