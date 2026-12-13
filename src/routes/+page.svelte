<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';
	import { m } from '#lib/paraglide/messages';
	import { pageTitle } from '#lib/seo/seo';
</script>

<svelte:head>
	<title>{pageTitle({ claim: m.tagline() })}</title>
</svelte:head>

<main
	id="main-content"
	class="flex min-h-screen flex-col items-center justify-center gap-6 bg-base-100"
>
	<h1>
		<Logo product="munify" class="h-16 w-auto" />
	</h1>
	<p class="text-xl font-light">{m.tagline()}</p>
</main>
