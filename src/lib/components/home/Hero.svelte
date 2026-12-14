<!--
	@component
	Section 1 and 2 of the homepage: claim, lead, and the two apps with their symbols and the links
	to their instances. Beside the headline the MUNify chamber assembles itself, whole and with its
	clear space, and drifts a little slower than the page when scrolled; the text rises in line by
	line (reduced motion: all of it is just there).
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { GITHUB_ORG, INSTANCES } from '#lib/data/facts';
	import AppMark from '#lib/components/brand/AppMark.svelte';
	import ChamberSymbol from '#lib/components/brand/ChamberSymbol.svelte';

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

<section class="ground-navy overflow-hidden" aria-labelledby="hero-title">
	<div
		class="container-site grid items-center gap-12 pt-20 pb-24 md:pt-28 md:pb-32 lg:grid-cols-[minmax(0,1fr)_auto]"
	>
		<div class="hero-enter flex flex-col gap-8">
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
		<!-- Clear space of the centre table square (~24 % of the symbol) on every side -->
		<div
			class="hero-chamber hidden self-start p-[clamp(3.84rem,6.24vw,5.76rem)] pt-[clamp(5rem,8vw,7rem)] xl:block"
		>
			<ChamberSymbol class="h-auto w-[clamp(16rem,26vw,24rem)]" />
		</div>
	</div>
</section>
