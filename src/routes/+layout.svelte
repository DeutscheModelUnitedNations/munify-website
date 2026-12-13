<script lang="ts">
	import '../app.css';
	import '@phosphor-icons/web/duotone/style.css';
	import '@phosphor-icons/web/fill/style.css';
	import { BrandHead } from '@deutschemodelunitednations/munify-brand';
	import { m } from '#lib/paraglide/messages';
	import { SITE_ORIGIN } from '#lib/seo/site';
	import { applyTheme } from '#lib/state/theme.svelte.js';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';

	let { children } = $props();

	applyTheme();
</script>

<!-- Favicons, manifest, theme colour and the social card, served by `munifyBrand` -->
<BrandHead product="munify" origin={SITE_ORIGIN} splash={false} />

<a
	href="#main-content"
	class="btn btn-primary fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0"
>
	{m.skipToContent()}
</a>

<div class="flex min-h-screen flex-col bg-base-100 text-base-content">
	<SiteHeader />
	{@render children()}
	<SiteFooter />
</div>
