<!--
	@component
	The head of every page: title, description, canonical URL, `hreflang` alternates (German is
	`x-default`), Open Graph and Twitter texts, structured data. The share image itself comes from
	`BrandHead` in the root layout, so no page sends two `og:image`.
-->
<script lang="ts">
	import { getLocale } from '#lib/paraglide/runtime';
	import { jsonLdScript, type JsonLd } from './jsonLd';
	import { SITE_ORIGIN } from './site';

	let {
		title,
		description,
		paths,
		type = 'website',
		jsonLd = [],
		noindex = false
	}: {
		title: string;
		description: string;
		/** The page's path in each locale; without it (404) no canonical or alternates */
		paths?: { de: string; en: string };
		type?: 'website' | 'article';
		jsonLd?: JsonLd[];
		noindex?: boolean;
	} = $props();

	const locale = $derived(getLocale());
	const url = (path: string) => `${SITE_ORIGIN}${path}`;
	const canonical = $derived(paths ? url(locale === 'en' ? paths.en : paths.de) : undefined);
	const structuredData = $derived(jsonLd.length > 0 ? jsonLdScript(jsonLd) : '');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}
	{#if paths && canonical}
		<link rel="canonical" href={canonical} />
		<link rel="alternate" hreflang="de" href={url(paths.de)} />
		<link rel="alternate" hreflang="en" href={url(paths.en)} />
		<link rel="alternate" hreflang="x-default" href={url(paths.de)} />
		<meta property="og:url" content={canonical} />
	{/if}
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content="MUNify" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:locale" content={locale === 'en' ? 'en_GB' : 'de_DE'} />
	<meta property="og:locale:alternate" content={locale === 'en' ? 'de_DE' : 'en_GB'} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD from our own builders, `<` escaped -->
	{@html structuredData}
</svelte:head>
