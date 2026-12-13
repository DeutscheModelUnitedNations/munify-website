<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages';
	import { getLocale, localizeHref, locales } from '#lib/paraglide/runtime';

	const NAMES: Record<(typeof locales)[number], string> = { de: 'Deutsch', en: 'English' };

	const current = $derived(getLocale());
</script>

<!-- Plain links: crawlers find every page in both languages, and each loads in its own locale -->
<nav aria-label={m.languageSwitch()} class="flex gap-1">
	{#each locales as locale (locale)}
		<a
			href={localizeHref(page.url.pathname, { locale })}
			hreflang={locale}
			lang={locale}
			class="btn btn-ghost btn-sm"
			aria-current={locale === current ? 'true' : undefined}
			data-sveltekit-reload
		>
			{NAMES[locale]}
		</a>
	{/each}
</nav>
