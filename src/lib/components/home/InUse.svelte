<!--
	@component
	Section 5 (navy): where MUNify runs, the hand-kept numbers that are filled in (`facts.ts`), and
	the open-source facts from the release snapshot.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import { CONFERENCES, FACTS } from '#lib/data/facts';
	import { reveal } from '#lib/helpers/reveal';

	let { contributors, releases }: { contributors: number; releases: number } = $props();

	const format = (value: number) => new Intl.NumberFormat(getLocale()).format(value);

	const facts = $derived(
		[
			{ value: FACTS.conferences, label: m.factConferences() },
			{ value: FACTS.participants, label: m.factParticipants() },
			{ value: FACTS.papers, label: m.factPapers() },
			{ value: contributors > 0 ? contributors : null, label: m.factContributors() },
			{ value: releases > 0 ? releases : null, label: m.factReleases() }
		]
			.filter((fact) => fact.value !== null)
			.map((fact) => ({ text: format(fact.value ?? 0), label: fact.label }))
			.concat([{ text: 'AGPL-3.0', label: m.factLicense() }])
	);

	const names = $derived({ 'mun-sh': m.munShName(), munbw: m.munBwName() });
</script>

<section id="im-einsatz" class="ground-navy" aria-labelledby="in-use-title">
	<div class="container-site flex flex-col gap-14 py-24 md:py-28" {@attach reveal}>
		<div class="flex flex-col gap-5">
			<span class="accent-stripe"></span>
			<h2 id="in-use-title" class="text-5xl font-extralight md:text-6xl">{m.inUseTitle()}</h2>
			<p class="max-w-2xl text-xl font-light">{m.inUseLead()}</p>
		</div>
		<dl class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
			{#each facts as fact (fact.label)}
				<div class="flex flex-col-reverse gap-2 border-t border-white/30 pt-5">
					<dt class="text-base font-light">{fact.label}</dt>
					<dd class="text-5xl leading-none font-extralight">{fact.text}</dd>
				</div>
			{/each}
		</dl>
		<div class="flex flex-col gap-5">
			<h3 class="eyebrow text-xs opacity-80">{m.inUseConferences()}</h3>
			<ul class="grid gap-6 sm:grid-cols-2">
				{#each CONFERENCES as conference (conference.id)}
					<li>
						<a
							href={conference.url}
							class="flex h-full flex-col gap-1 border border-white/30 px-6 py-5 no-underline hover:bg-white/5"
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
