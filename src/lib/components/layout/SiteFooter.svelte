<!--
	@component
	The navy footer: MUNify mark, apps and their manuals, project links, contact, legal pages,
	language, theme and contrast.
-->
<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';
	import { m } from '#lib/paraglide/messages';
	import { localizeHref } from '#lib/paraglide/runtime';
	import { GITHUB_ORG, INSTANCES, MANUALS, SUPPORT_EMAIL } from '#lib/data/facts';
	import { repositoryUrl } from '#lib/releases/repositories';
	import { pathOf } from '#lib/site/pages';
	import ContrastToggle from './ContrastToggle.svelte';
	import LanguageSwitch from './LanguageSwitch.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	type Link = { href: string; label: string };

	const columns: { title: string; links: Link[] }[] = $derived([
		{
			title: m.footerApps(),
			links: [
				{ href: INSTANCES.chase, label: m.openChase() },
				{ href: MANUALS.chase, label: m.manualOf({ app: 'CHASE' }) },
				{ href: INSTANCES.delegator, label: m.openDelegator() },
				{ href: MANUALS.delegator, label: m.manualOf({ app: 'DELEGATOR' }) }
			]
		},
		{
			title: m.footerProject(),
			links: [
				{ href: localizeHref(pathOf('news')), label: m.navNews() },
				{ href: localizeHref(pathOf('selfHostChase')), label: m.selfHostChase() },
				{ href: localizeHref(pathOf('selfHostDelegator')), label: m.selfHostDelegator() },
				{ href: localizeHref(pathOf('contribute')), label: m.navContribute() },
				{ href: GITHUB_ORG, label: 'GitHub' }
			]
		},
		{
			title: m.footerContact(),
			links: [
				{ href: `mailto:${SUPPORT_EMAIL}`, label: SUPPORT_EMAIL },
				{ href: `${repositoryUrl('chase')}/issues`, label: `${m.footerIssues()}: CHASE` },
				{ href: `${repositoryUrl('delegator')}/issues`, label: `${m.footerIssues()}: DELEGATOR` }
			]
		},
		{
			title: m.footerLegal(),
			links: [
				{ href: localizeHref(pathOf('imprint')), label: m.imprint() },
				{ href: localizeHref(pathOf('privacy')), label: m.privacy() },
				{ href: localizeHref(pathOf('license')), label: m.license() }
			]
		}
	]);
</script>

<footer class="ground-navy">
	<div class="container-site grid gap-12 py-16 md:grid-cols-[1.3fr_repeat(4,1fr)]">
		<div class="flex flex-col gap-4">
			<Logo product="munify" class="h-8 w-auto self-start" decorative />
			<p class="max-w-xs text-sm font-light">
				<a href="https://www.dmun.de">{m.footerByDmun()}</a>
			</p>
		</div>
		{#each columns as column (column.title)}
			<div class="flex flex-col gap-3 text-sm">
				<h2 class="eyebrow text-xs opacity-80">{column.title}</h2>
				<ul class="flex flex-col gap-2">
					{#each column.links as link (link.href)}
						<li><a href={link.href}>{link.label}</a></li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
	<div class="container-site">
		<div
			class="flex flex-col items-start justify-between gap-4 border-t border-white/20 py-6 sm:flex-row sm:items-center"
		>
			<p class="text-xs opacity-80">
				© {new Date().getFullYear()} Deutsche Model United Nations e.V.
			</p>
			<div class="flex flex-wrap items-center gap-1">
				<LanguageSwitch />
				<ThemeToggle />
				<ContrastToggle />
			</div>
		</div>
	</div>
</footer>
