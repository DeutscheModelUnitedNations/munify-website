<script lang="ts">
	import '../app.css';
	import '@phosphor-icons/web/duotone/style.css';
	import '@phosphor-icons/web/fill/style.css';
	import { BrandHead } from '@deutschemodelunitednations/munify-brand';
	import { SITE_ORIGIN } from '#lib/seo/site';

	let { children } = $props();
</script>

<!-- Favicons, manifest, theme colour and the social card, served by `munifyBrand` -->
<BrandHead product="munify" origin={SITE_ORIGIN} splash={false} />

{@render children()}
