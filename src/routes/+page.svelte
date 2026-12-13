<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';
	import { pageTitle } from '#lib/seo/seo';
</script>

<svelte:head>
	<title>{pageTitle({})}</title>
</svelte:head>

<main id="main-content" class="flex min-h-screen items-center justify-center bg-base-100">
	<h1>
		<Logo product="munify" class="h-16 w-auto" />
	</h1>
</main>
