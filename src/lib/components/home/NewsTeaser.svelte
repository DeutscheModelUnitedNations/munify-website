<!--
	@component
	Section 6: the newest version of each app with its summary (or its changes, on GitHub in
	English), a button to its news (the news page narrowed to it) and a link to its changelog.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime';
	import { newsPathOf } from '#lib/releases/newsList';
	import type { Release } from '#lib/releases/parse';
	import { changelogUrl } from '#lib/releases/repositories';
	import { reveal } from '#lib/helpers/reveal';
	import { pathOf } from '#lib/site/pages';
	import { formatDay } from '#lib/helpers/dates';
	import AppMark from '#lib/components/brand/AppMark.svelte';
	import ReleaseNotes from '#lib/components/news/ReleaseNotes.svelte';

	let { latest }: { latest: Release[] } = $props();

	const NAMES = { chase: 'CHASE', delegator: 'DELEGATOR' } as const;
</script>

<section id="neuigkeiten" class="ground-plain" aria-labelledby="news-title">
	<div class="container-site flex flex-col gap-10 py-24 md:py-28">
		<div class="flex flex-wrap items-end justify-between gap-4">
			<h2 id="news-title" class="text-accent-blue text-5xl font-light">{m.newsTitle()}</h2>
			<a href={localizeHref(pathOf('news'))} class="link font-bold">{m.newsAll()}</a>
		</div>
		<div class="grid gap-6 md:grid-cols-2">
			{#each latest as release (release.app)}
				<article class="ground-paper flex flex-col gap-5 p-8 md:p-10" {@attach reveal}>
					<AppMark product={release.app} size="sm" heading="h3" />
					<p class="eyebrow text-base-content/70 text-xs">
						{m.newsLatest()} ·
						<time datetime={release.date}>
							{formatDay({ day: release.date, locale: getLocale() })}
						</time>
					</p>
					<p class="text-accent-blue text-6xl leading-none font-extralight">{release.version}</p>
					<ReleaseNotes {release} limit={4} />
					<div class="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
						<a href={localizeHref(newsPathOf(release.app))} class="btn btn-primary">
							{m.newsDetails({ app: NAMES[release.app] })}
						</a>
						<a href={changelogUrl(release.app)} class="link text-sm font-bold">
							<i
								aria-hidden="true"
								class="ph-duotone ph-github-logo mr-1 inline-block align-text-bottom text-base"
							></i>{m.newsChangelog({
								app: NAMES[release.app]
							})}
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
