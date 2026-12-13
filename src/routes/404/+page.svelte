<!--
	The page nginx answers unknown paths with (status 404): `/404.html`, and `/en/404.html` below
	`/en/`. Prerendered like every page; not in the sitemap, `noindex`.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { localizeHref } from '#lib/paraglide/runtime';
	import { INSTANCES, MANUALS } from '#lib/data/facts';
	import { pageTitle } from '#lib/seo/seo';
	import Seo from '#lib/seo/Seo.svelte';
	import AppMark from '#lib/components/brand/AppMark.svelte';
</script>

<Seo title={pageTitle({ page: m.notFoundTitle() })} description={m.metaNotFound()} noindex />

<main id="main-content" tabindex="-1" class="ground-navy flex-1 outline-none">
	<div class="container-site flex flex-col gap-8 py-24 md:py-32">
		<span class="accent-stripe"></span>
		<p class="text-8xl leading-none font-extralight" aria-hidden="true">404</p>
		<h1 class="text-5xl font-extralight md:text-6xl">{m.notFoundTitle()}</h1>
		<p class="max-w-2xl text-xl font-light">{m.notFoundLead()}</p>
		<a href={localizeHref('/')} class="btn btn-inverse btn-lg self-start">{m.notFoundHome()}</a>
		<ul class="mt-6 grid max-w-3xl gap-8 sm:grid-cols-2">
			{#each ['chase', 'delegator'] as const as app (app)}
				<li class="flex flex-col items-start gap-4 border-t border-white/40 pt-6">
					<AppMark product={app} size="sm" />
					<a href={MANUALS[app]}>{m.manual()}</a>
					<a href={INSTANCES[app]}>{app === 'chase' ? m.openChase() : m.openDelegator()}</a>
				</li>
			{/each}
		</ul>
	</div>
</main>
