<!--
	@component
	What a release changed. With the release notes the app's release workflow writes: what the
	release is about, the features and improvements by audience, the fixes folded away. Older
	releases show their prose summary; releases without either the change list from GitHub, or a
	note that it was maintenance only. Below notes or a summary, folded, GitHub's full list of pull
	requests.

	With `limit` (the home page's teaser) only the focus and the first item titles show.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import type { Release } from '#lib/releases/parse';
	import ChangeList from './ChangeList.svelte';
	import Changelog from './Changelog.svelte';
	import NotesFull from './NotesFull.svelte';
	import NotesTeaser from './NotesTeaser.svelte';

	let { release, limit }: { release: Release; limit?: number } = $props();

	const locale = $derived(getLocale() === 'en' ? 'en' : 'de');
	const notes = $derived(release.notes?.[locale] ?? null);
	const withChangelog = $derived(
		!limit && (notes !== null || release.summary !== null) && release.changelog.length > 0
	);
</script>

<div class="flex flex-col gap-5">
	{#if notes && limit}
		<NotesTeaser {notes} {limit} />
	{:else if notes}
		<NotesFull {notes} />
	{:else if release.summary}
		<p class="leading-relaxed">{release.summary[locale]}</p>
	{:else if release.changes.length > 0}
		<ChangeList changes={release.changes} {limit} {locale} />
	{:else}
		<p class="text-base-content/80">{m.newsMaintenance()}</p>
	{/if}
	{#if withChangelog}
		<Changelog changelog={release.changelog} {locale} />
	{/if}
</div>
