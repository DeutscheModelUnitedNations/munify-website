<!--
	@component
	Sections 7 and 8: self-hosting and contributing, the image names, and the smaller MUNify tools
	with their repositories.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { localizeHref } from '#lib/paraglide/runtime';
	import { GITHUB_ORG, TOOLS } from '#lib/data/facts';
	import { reveal } from '#lib/helpers/reveal';
	import { pathOf } from '#lib/site/pages';

	const toolTexts = $derived({
		badgeGenerator: m.badgeGeneratorText(),
		streamline: m.streamlineText()
	});
</script>

<section id="selbst-hosten" class="ground-paper scroll-mt-4" aria-labelledby="self-host-title">
	<div
		class="container-site grid grid-cols-[minmax(0,1fr)] gap-14 py-24 md:py-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
	>
		<div class="reveal-stagger flex flex-col gap-6" {@attach reveal}>
			<span class="accent-stripe"></span>
			<h2 id="self-host-title" class="text-accent-blue text-5xl leading-tight font-light">
				{m.selfHostTitle()}
			</h2>
			<p class="text-lg leading-relaxed">{m.selfHostLead()}</p>
			<pre
				class="overflow-x-auto bg-[#1b1837] p-5 text-sm leading-relaxed text-white"
				aria-label="Docker"
				tabindex="0"><code
					>docker pull ghcr.io/deutschemodelunitednations/munify-chase
docker pull ghcr.io/deutschemodelunitednations/munify-delegator</code
				></pre>
			<div class="flex flex-wrap gap-3">
				<a href={localizeHref(pathOf('selfHostChase'))} class="btn btn-primary">
					{m.selfHostChase()}
				</a>
				<a href={localizeHref(pathOf('selfHostDelegator'))} class="btn btn-primary">
					{m.selfHostDelegator()}
				</a>
				<a href={localizeHref(pathOf('contribute'))} class="btn btn-outline">{m.navContribute()}</a>
				<a href={GITHUB_ORG} class="btn btn-ghost">
					<i aria-hidden="true" class="ph-duotone ph-github-logo"></i>GitHub
				</a>
			</div>
		</div>
		<div id="mehr" class="reveal-stagger flex scroll-mt-4 flex-col gap-5" {@attach reveal}>
			<h3 class="eyebrow text-base-content/80 text-xs">{m.moreTitle()}</h3>
			<ul class="flex flex-col gap-4">
				{#each TOOLS as tool (tool.id)}
					<li class="ground-plain flex flex-col gap-2 p-6">
						<span class="text-lg font-bold">{tool.name}</span>
						<span class="leading-relaxed">{toolTexts[tool.id]}</span>
						<a href={tool.url} class="link self-start text-sm font-bold">
							{m.repository()}<span class="sr-only">: {tool.name}</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
