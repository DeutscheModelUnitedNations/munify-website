<!--
	@component
	GitHub's full list of a release's pull requests, folded: the detailed changelog below the notes.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import type { ChangelogGroup } from '#lib/releases/parse';

	let { changelog, locale }: { changelog: ChangelogGroup[]; locale: 'de' | 'en' } = $props();

	const count = $derived(changelog.reduce((sum, group) => sum + group.entries.length, 0));
</script>

<details class="border-base-300 border">
	<summary class="cursor-pointer px-4 py-3 font-bold">{m.notesChangelog({ count })}</summary>
	<div class="flex flex-col gap-4 px-4 pb-4">
		{#if locale === 'de'}
			<p class="text-base-content/70 text-sm">{m.newsChangesInEnglish()}</p>
		{/if}
		{#each changelog as group, index (index)}
			<div class="flex flex-col gap-1" lang="en">
				{#if group.category}
					<h4 class="text-sm font-bold">{group.category}</h4>
				{/if}
				<ul class="flex list-disc flex-col gap-1 pl-5 text-sm">
					{#each group.entries as entry, entryIndex (entryIndex)}
						<li>
							{#if entry.url}
								<a href={entry.url} class="link">{entry.title}</a>
							{:else}
								{entry.title}
							{/if}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</details>
