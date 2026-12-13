<!--
	@component
	Section 1 and 2 of the homepage: claim, lead, and the two apps with their symbols and the links
	to their instances. The MUNify chamber builds itself beside the headline (reduced motion: it is
	just there).
-->
<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';
	import { m } from '#lib/paraglide/messages';
	import { GITHUB_ORG, INSTANCES } from '#lib/data/facts';
	import AppMark from '#lib/components/brand/AppMark.svelte';

	const apps = $derived([
		{
			product: 'chase',
			when: m.chaseWhen(),
			href: INSTANCES.chase,
			cta: m.openChase(),
			anchor: '#chase'
		},
		{
			product: 'delegator',
			when: m.delegatorWhen(),
			href: INSTANCES.delegator,
			cta: m.openDelegator(),
			anchor: '#delegator'
		}
	] as const);
</script>

<section class="ground-navy relative overflow-hidden" aria-labelledby="hero-title">
	<div
		class="chamber-build pointer-events-none absolute top-24 -right-48 hidden xl:block"
		aria-hidden="true"
	>
		<Logo product="munify" variant="symbol" class="h-[34rem] w-auto" decorative />
	</div>
	<div class="container-site relative flex flex-col gap-8 pt-20 pb-24 md:pt-28 md:pb-32">
		<span class="accent-stripe"></span>
		<p class="eyebrow">{m.heroEyebrow()}</p>
		<h1
			id="hero-title"
			class="max-w-3xl text-[clamp(3rem,7.5vw,6.75rem)] leading-[0.98] font-extralight tracking-[-0.02em]"
		>
			{m.heroClaim()}
		</h1>
		<p class="max-w-2xl text-xl leading-relaxed font-light">{m.heroLead()}</p>
		<ul class="mt-4 grid max-w-3xl gap-8 sm:grid-cols-2">
			{#each apps as app (app.product)}
				<li class="flex flex-col items-start gap-5 border-t border-white/40 pt-6">
					<a href={app.anchor} class="no-underline">
						<AppMark product={app.product} size="lg" />
					</a>
					<span class="text-base font-light">{app.when}</span>
					<a href={app.href} class="btn btn-inverse btn-lg">{app.cta}</a>
				</li>
			{/each}
		</ul>
		<a href={GITHUB_ORG} class="self-start font-bold">
			<i aria-hidden="true" class="ph-duotone ph-github-logo mr-1"></i>{m.sourceOnGithub()}
		</a>
	</div>
</section>
