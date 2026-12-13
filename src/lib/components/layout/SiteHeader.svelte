<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';
	import { m } from '#lib/paraglide/messages';
	import { localizeHref } from '#lib/paraglide/runtime';
	import LanguageSwitch from './LanguageSwitch.svelte';
</script>

<header class="flex items-center justify-between gap-4 bg-base-100 px-6 py-4">
	<a href={localizeHref('/')} aria-label={m.homeLink()}>
		<Logo product="munify" class="h-8 w-auto" decorative />
	</a>
	<LanguageSwitch />
</header>
