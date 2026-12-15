<!--
	@component
	Release notes in full: the focus, the features and improvements by audience, with how they
	worked before where that changed, and the fixes folded away.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import type { Notes } from '#lib/releases/parse';
	import KindLabel from './KindLabel.svelte';
	import { NOTES_KINDS } from './notesKinds';

	let { notes }: { notes: Notes } = $props();

	const groups = $derived(notes.groups.filter((group) => group.items.length > 0));
</script>

<p class="text-lg leading-relaxed">{notes.focus}</p>
{#each groups as group, index (index)}
	<section class="border-base-300 flex flex-col gap-4 border-t pt-5">
		<h3 class="text-accent-blue text-xl font-bold">{group.audience}</h3>
		<ul class="flex flex-col gap-5">
			{#each group.items as item, itemIndex (itemIndex)}
				<li class="flex flex-col gap-1.5">
					<p class="flex flex-wrap items-baseline gap-x-2">
						<KindLabel label={NOTES_KINDS[item.kind].label()} icon={NOTES_KINDS[item.kind].icon} />
						<span class="font-bold">{item.title}</span>
					</p>
					{#if item.before}
						<p class="text-base-content/75 border-base-300 border-l-2 pl-3">
							<span class="font-bold">{m.notesBefore()}</span>
							{item.before}
						</p>
					{/if}
					<p class="leading-relaxed">{item.text}</p>
				</li>
			{/each}
		</ul>
	</section>
{/each}
{#if notes.fixes.length > 0}
	<details class="border-base-300 border">
		<summary class="cursor-pointer px-4 py-3 font-bold">
			{m.notesFixes({ count: notes.fixes.length })}
		</summary>
		<ul class="flex list-disc flex-col gap-2 px-4 pb-4 pl-9">
			{#each notes.fixes as fix, index (index)}
				<li>{fix}</li>
			{/each}
		</ul>
	</details>
{/if}
