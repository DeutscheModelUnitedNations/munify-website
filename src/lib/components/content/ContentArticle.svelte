<!--
	@component
	A subpage rendered from Markdown at build time (`content/<locale>/<page>.md`): navy title band,
	table of contents on wide screens, the text in DaisyUI's typography.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import type { ContentPage } from '#lib/content/render';
	import { techArticle } from '#lib/seo/jsonLd';
	import { pageTitle } from '#lib/seo/seo';
	import { SITE_ORIGIN } from '#lib/seo/site';
	import Seo from '#lib/seo/Seo.svelte';
	import type { Page } from '#lib/site/pages';

	let {
		content,
		page,
		article = false,
		eyebrow
	}: {
		content: ContentPage;
		page: Page;
		/** A guide (TechArticle in the structured data), not a legal page */
		article?: boolean;
		eyebrow?: string;
	} = $props();

	const locale = $derived(getLocale());
	const url = $derived(`${SITE_ORIGIN}${locale === 'en' ? page.en : page.de}`);
</script>

<Seo
	title={pageTitle({ page: content.title })}
	description={content.description}
	paths={page}
	type={article ? 'article' : 'website'}
	jsonLd={article
		? [techArticle({ headline: content.title, description: content.description, url, locale })]
		: []}
/>

<main id="main-content" tabindex="-1" class="flex-1 outline-none">
	<div class="ground-navy">
		<div class="container-site flex flex-col gap-5 pt-16 pb-14 md:pt-20">
			<span class="accent-stripe"></span>
			{#if eyebrow}
				<p class="eyebrow">{eyebrow}</p>
			{/if}
			<h1 class="text-5xl leading-tight font-extralight md:text-6xl">{content.title}</h1>
			{#if content.description}
				<p class="max-w-3xl text-lg font-light">{content.description}</p>
			{/if}
		</div>
	</div>
	<div
		class="container-site grid grid-cols-[minmax(0,1fr)] gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_16rem]"
	>
		<article class="content-prose prose max-w-3xl prose-headings:font-normal">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own Markdown, rendered at build time -->
			{@html content.html}
		</article>
		{#if content.toc.length > 2}
			<nav aria-labelledby="toc-title" class="hidden lg:block">
				<div class="sticky top-8 flex flex-col gap-3 border-l-2 border-[var(--color-accent)] pl-5">
					<h2 id="toc-title" class="eyebrow text-base-content/80 text-xs">{m.tocLabel()}</h2>
					<ul class="flex flex-col gap-2 text-sm">
						{#each content.toc as entry (entry.id)}
							<li><a href="#{entry.id}" class="link link-hover">{entry.text}</a></li>
						{/each}
					</ul>
				</div>
			</nav>
		{/if}
	</div>
</main>
