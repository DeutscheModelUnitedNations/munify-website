<!--
	@component
	Section 5 (navy): where MUNify runs, the hand-kept numbers that are filled in (`facts.ts`), and
	the open-source facts from the release snapshot. The numbers count up when scrolled to.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import { CONFERENCES, FACTS, type Fact } from '#lib/data/facts';
	import { countUp } from '#lib/helpers/countUp';
	import { reveal } from '#lib/helpers/reveal';

	let { contributors, releases }: { contributors: number; releases: number } = $props();

	type Shown = {
		label: string;
		text: string;
		count?: { to: number; format: (value: number) => string };
	};

	const counted = (value: number): Fact => (value > 0 ? { value } : null);

	const facts = $derived.by(() => {
		const number = new Intl.NumberFormat(getLocale());
		const entries: { fact: Fact; label: string }[] = [
			{ fact: FACTS.conferences, label: m.factConferences() },
			{ fact: FACTS.users, label: m.factUsers() },
			{ fact: FACTS.papers, label: m.factPapers() },
			{ fact: counted(contributors), label: m.factContributors() },
			{ fact: counted(releases), label: m.factReleases() }
		];
		const shown: Shown[] = entries.flatMap(({ fact, label }) => {
			if (!fact) return [];
			const format = (value: number) => `${number.format(value)}${fact.atLeast ? '+' : ''}`;
			return [{ label, text: format(fact.value), count: { to: fact.value, format } }];
		});
		return [...shown, { text: 'AGPL-3.0', label: m.factLicense() }];
	});

	const names = $derived({ 'mun-sh': m.munShName(), munbw: m.munBwName() });
</script>

<section id="im-einsatz" class="ground-navy" aria-labelledby="in-use-title">
	<div class="container-site flex flex-col gap-14 py-24 md:py-28">
		<div class="reveal-stagger flex flex-col gap-5" {@attach reveal}>
			<span class="accent-stripe"></span>
			<h2 id="in-use-title" class="text-5xl font-extralight md:text-6xl">{m.inUseTitle()}</h2>
			<p class="max-w-2xl text-xl font-light">{m.inUseLead()}</p>
		</div>
		<dl class="reveal-stagger grid gap-10 sm:grid-cols-2 lg:grid-cols-3" {@attach reveal}>
			{#each facts as fact (fact.label)}
				<div class="flex flex-col-reverse gap-2 border-t border-white/30 pt-5">
					<dt class="text-base font-light">{fact.label}</dt>
					{#if fact.count}
						<dd
							class="text-5xl leading-none font-extralight tabular-nums"
							{@attach countUp(fact.count)}
						>
							{fact.text}
						</dd>
					{:else}
						<dd class="text-5xl leading-none font-extralight">{fact.text}</dd>
					{/if}
				</div>
			{/each}
		</dl>
		<div class="flex flex-col gap-5">
			<h3 class="eyebrow text-xs opacity-80">{m.inUseConferences()}</h3>
			<ul class="reveal-stagger grid gap-6 sm:grid-cols-2" {@attach reveal}>
				{#each CONFERENCES as conference (conference.id)}
					<li>
						<a
							href={conference.url}
							class="flex h-full flex-col gap-1 border border-white/30 px-6 py-5 no-underline transition-colors hover:border-white hover:bg-white/5"
						>
							<span class="text-3xl font-bold tracking-wide">{conference.short}</span>
							<span class="font-light">{names[conference.id]}</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
