<!--
	@component
	Release notes in short, for the home page's teaser: the focus and the first item titles.
-->
<script lang="ts">
	import type { Notes } from '#lib/releases/parse';
	import KindLabel from './KindLabel.svelte';
	import { NOTES_KINDS } from './notesKinds';

	let { notes, limit }: { notes: Notes; limit: number } = $props();

	const items = $derived(notes.groups.flatMap((group) => group.items));
	const shown = $derived(items.slice(0, limit));
</script>

<p class="leading-relaxed">{notes.focus}</p>
{#if shown.length > 0}
	<ul class="flex flex-col gap-2">
		{#each shown as item, index (index)}
			<li class="flex flex-wrap items-baseline gap-x-2">
				<KindLabel label={NOTES_KINDS[item.kind].label()} icon={NOTES_KINDS[item.kind].icon} />
				<span>{item.title}</span>
			</li>
		{/each}
		{#if items.length > shown.length}
			<li class="text-base-content/70">+ {items.length - shown.length}</li>
		{/if}
	</ul>
{/if}
