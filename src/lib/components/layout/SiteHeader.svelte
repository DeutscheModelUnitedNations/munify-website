<!--
	@component
	The navy bar on top of every page: MUNify lockup (white on navy), the main links and the
	language switch. On small screens the links fold into a disclosure that works without
	JavaScript.
-->
<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';
	import { m } from '#lib/paraglide/messages';
	import { localizeHref } from '#lib/paraglide/runtime';
	import { pathOf } from '#lib/site/pages';
	import LanguageSwitch from './LanguageSwitch.svelte';

	const links = $derived([
		{ href: `${localizeHref('/')}#chase`, label: 'CHASE' },
		{ href: `${localizeHref('/')}#delegator`, label: 'DELEGATOR' },
		{ href: localizeHref(pathOf('news')), label: m.navNews() },
		{ href: `${localizeHref('/')}#selbst-hosten`, label: m.navSelfHost() },
		{ href: localizeHref(pathOf('contribute')), label: m.navContribute() }
	]);
</script>

<header class="ground-navy">
	<div class="container-site flex items-center justify-between gap-6 py-5">
		<a href={localizeHref('/')} aria-label={m.homeLink()} class="shrink-0">
			<Logo product="munify" class="h-8 w-auto" decorative />
		</a>
		<nav aria-label={m.navMain()} class="hidden items-center gap-7 text-[0.95rem] lg:flex">
			{#each links as link (link.href)}
				<a href={link.href} class="no-underline hover:underline">{link.label}</a>
			{/each}
		</nav>
		<div class="flex items-center gap-2">
			<LanguageSwitch />
			<details class="dropdown dropdown-end lg:hidden">
				<summary class="btn btn-sm btn-outline-inverse list-none">
					<i aria-hidden="true" class="ph-duotone ph-list text-lg"></i>
					{m.navMenu()}
				</summary>
				<nav
					aria-label={m.navMain()}
					class="dropdown-content z-40 mt-2 flex w-60 flex-col bg-base-100 p-2 text-base-content shadow-none ring-1 ring-base-300"
				>
					{#each links as link (link.href)}
						<a href={link.href} class="px-3 py-2 text-base-content! hover:bg-base-200">
							{link.label}
						</a>
					{/each}
				</nav>
			</details>
		</div>
	</div>
</header>
