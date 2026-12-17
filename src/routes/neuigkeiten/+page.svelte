<script lang="ts">
	import { onMount } from 'svelte';
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import { formatDay } from '#lib/helpers/dates';
	import { appFilterOf } from '#lib/releases/newsList';
	import type { App } from '#lib/releases/parse';
	import { changelogUrl } from '#lib/releases/repositories';
	import { itemList } from '#lib/seo/jsonLd';
	import { pageTitle } from '#lib/seo/seo';
	import Seo from '#lib/seo/Seo.svelte';
	import { pageById } from '#lib/site/pages';
	import AppMark from '#lib/components/brand/AppMark.svelte';
	import ReleaseNotes from '#lib/components/news/ReleaseNotes.svelte';

	let { data } = $props();

	const NAMES = { chase: 'CHASE', delegator: 'DELEGATOR' } as const;
	const FILTERS: (App | null)[] = [null, 'chase', 'delegator'];

	// The page is prerendered with every release; `?app=` narrows it once the page runs
	let filter = $state<App | null>(null);
	onMount(() => {
		filter = appFilterOf(new URL(location.href).searchParams.get('app'));
	});

	function choose(app: App | null) {
		filter = app;
		const url = new URL(location.href);
		if (app) url.searchParams.set('app', app);
		else url.searchParams.delete('app');
		history.replaceState(history.state, '', url);
	}

	const shown = $derived(data.releases.filter((release) => !filter || release.app === filter));
	const locale = $derived(getLocale());
</script>

<Seo
	title={pageTitle({ page: m.newsTitle() })}
	description={m.metaNewsDescription()}
	paths={pageById('news')}
	jsonLd={[
		itemList({
			name: m.newsTitle(),
			items: data.releases
				.slice(0, 20)
				.map((release) => ({ name: `${NAMES[release.app]} ${release.version}`, url: release.url }))
		})
	]}
/>

<main id="main-content" tabindex="-1" class="flex-1 outline-none">
	<div class="ground-navy">
		<div class="container-site flex flex-col gap-5 pt-16 pb-14 md:pt-20">
			<span class="accent-stripe"></span>
			<h1 class="text-5xl font-extralight md:text-6xl">{m.newsTitle()}</h1>
			<p class="max-w-3xl text-lg font-light">{m.newsPageLead()}</p>
		</div>
	</div>
	<div class="container-site flex flex-col gap-10 py-14">
		<div role="group" aria-label={m.newsFilter()} class="flex flex-wrap gap-2">
			{#each FILTERS as app (app ?? 'all')}
				<button
					type="button"
					class="btn {filter === app ? 'btn-primary' : 'btn-outline'}"
					aria-pressed={filter === app}
					onclick={() => choose(app)}
				>
					{app ? NAMES[app] : m.newsFilterAll()}
				</button>
			{/each}
		</div>
		<ol class="flex flex-col">
			{#each shown as release (`${release.app}${release.version}`)}
				<!-- The anchor the apps' Slack announcements link to (scripts/release-summary/slack.ts) -->
				<li
					id="{release.app}-{release.version}"
					class="grid scroll-mt-20 gap-4 border-t border-base-300 py-8 md:grid-cols-[16rem_minmax(0,1fr)]"
				>
					<div class="flex flex-col gap-2">
						<AppMark product={release.app} size="sm" />
						<h2 class="text-accent-blue text-4xl font-extralight">
							<span class="sr-only">{NAMES[release.app]}</span>
							{release.version}
						</h2>
						<time datetime={release.date} class="text-base-content/70 text-sm">
							{formatDay({ day: release.date, locale })}
						</time>
					</div>
					<div class="flex max-w-3xl flex-col gap-4">
						<ReleaseNotes {release} />
						<a href={release.url} class="link self-start text-sm font-bold">
							{m.newsOnGithub({ version: release.version })}
						</a>
					</div>
				</li>
			{/each}
		</ol>
		<p class="text-base-content/80">
			{m.newsOlder()}
			<a href={changelogUrl('chase')} class="link">CHASE</a>,
			<a href={changelogUrl('delegator')} class="link">DELEGATOR</a>
		</p>
	</div>
</main>
