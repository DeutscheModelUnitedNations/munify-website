<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import ContrastToggle from './ContrastToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<footer
	class="flex flex-col items-center justify-between gap-4 bg-base-200 px-6 py-8 text-sm md:flex-row"
>
	<p>{m.footerByDmun()}</p>
	<div class="flex gap-2">
		<ThemeToggle />
		<ContrastToggle />
	</div>
</footer>
