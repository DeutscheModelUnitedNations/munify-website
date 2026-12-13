<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages';
	import { getLocale, localizeHref, locales } from '#lib/paraglide/runtime';

	const SHORT: Record<(typeof locales)[number], string> = { de: 'DE', en: 'EN' };
	const NAMES: Record<(typeof locales)[number], string> = { de: 'Deutsch', en: 'English' };

	const current = $derived(getLocale());
</script>

<!-- Plain links: crawlers find every page in both languages, and each loads in its own locale -->
<nav aria-label={m.languageSwitch()} class="flex">
	{#each locales as locale (locale)}
		<a
			href={localizeHref(page.url.pathname, { locale })}
			hreflang={locale}
			lang={locale}
			class="px-2 py-1 text-sm font-bold no-underline opacity-70 hover:opacity-100 aria-[current=true]:underline aria-[current=true]:decoration-2 aria-[current=true]:underline-offset-6 aria-[current=true]:opacity-100"
			aria-current={locale === current ? 'true' : undefined}
			data-sveltekit-reload
		>
			<span aria-hidden="true">{SHORT[locale]}</span>
			<span class="sr-only">{NAMES[locale]}</span>
		</a>
	{/each}
</nav>
