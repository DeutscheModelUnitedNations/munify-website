<!--
	@component
	An app screenshot that follows the theme: the light and the dark capture are both in the HTML,
	CSS shows the one matching `data-theme` (`app.css`). The hidden one is `display: none`, so the
	browser neither loads it (lazy) nor reads it out.
-->
<script lang="ts">
	import { getLocale } from '#lib/paraglide/runtime';
	import { screenshotOf, type ScreenshotApp } from './screenshots';

	let {
		app,
		name,
		alt,
		sizes = '(min-width: 1024px) 50vw, 100vw',
		eager = false,
		class: className = ''
	}: {
		app: ScreenshotApp;
		name: string;
		alt: string;
		sizes?: string;
		/** Above the fold: load right away */
		eager?: boolean;
		class?: string;
	} = $props();

	const light = $derived(screenshotOf({ app, name, locale: getLocale(), theme: 'light' }));
	const dark = $derived(screenshotOf({ app, name, locale: getLocale(), theme: 'dark' }));
	const loading = $derived(eager ? 'eager' : 'lazy');
</script>

<div class="screenshot {className}">
	<enhanced:img src={light} {alt} {sizes} {loading} class="screenshot-light" />
	<enhanced:img src={dark} {alt} {sizes} {loading} class="screenshot-dark" />
</div>
