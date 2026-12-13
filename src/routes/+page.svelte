<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime';
	import { INSTANCES, MANUALS, SUPPORT_EMAIL } from '#lib/data/facts';
	import { organization, softwareApplication, webSite } from '#lib/seo/jsonLd';
	import { pageTitle } from '#lib/seo/seo';
	import Seo from '#lib/seo/Seo.svelte';
	import { PAGES, pathOf } from '#lib/site/pages';
	import { repositoryUrl } from '#lib/releases/repositories';
	import AppSection from '#lib/components/home/AppSection.svelte';
	import Hero from '#lib/components/home/Hero.svelte';
	import InUse from '#lib/components/home/InUse.svelte';
	import NewsTeaser from '#lib/components/home/NewsTeaser.svelte';
	import SelfHost from '#lib/components/home/SelfHost.svelte';

	let { data } = $props();

	const locale = $derived(getLocale());
	const home = PAGES[0];
</script>

<Seo
	title={pageTitle({ claim: m.metaHomeTitle() })}
	description={m.metaHomeDescription()}
	paths={home}
	jsonLd={[
		organization(),
		webSite({ locale }),
		softwareApplication({
			name: 'MUNify CHASE',
			description: m.chaseLead(),
			url: INSTANCES.chase,
			repository: repositoryUrl('chase'),
			locale
		}),
		softwareApplication({
			name: 'MUNify DELEGATOR',
			description: m.delegatorLead(),
			url: INSTANCES.delegator,
			repository: repositoryUrl('delegator'),
			locale
		})
	]}
/>

<main id="main-content" tabindex="-1" class="flex-1 outline-none">
	<Hero />
	<AppSection
		product="chase"
		number="01"
		ground="paper"
		title={m.chaseTitle()}
		lead={m.chaseLead()}
		features={[
			m.chaseFeatureSpeakers(),
			m.chaseFeatureVoting(),
			m.chaseFeatureRollCall(),
			m.chaseFeatureResolutions(),
			m.chaseFeatureStatus(),
			m.chaseFeaturePresentation(),
			m.chaseFeatureOffline()
		]}
		openLabel={m.openChase()}
		href={INSTANCES.chase}
		manual={MANUALS.chase}
		selfHostHref={localizeHref(pathOf('selfHostChase'))}
		selfHostLabel={m.selfHostChase()}
		shots={[
			{ name: 'speakers-list', alt: m.shotChaseSpeakers() },
			{ name: 'presentation-default', alt: m.shotChasePresentation() },
			{ name: 'amendment-review', alt: m.shotChaseAmendments() }
		]}
		clips={[
			{ name: 'speakers-list', label: m.clipChaseSpeakers(), class: 'min-w-0 flex-[3_1_20rem]' },
			{ name: 'device-vote', label: m.clipChaseVote(), class: 'w-48 flex-none' }
		]}
	>
		{#snippet availability()}
			{m.chaseAvailability()}
		{/snippet}
	</AppSection>
	<AppSection
		product="delegator"
		number="02"
		ground="plain"
		mirrored
		title={m.delegatorTitle()}
		lead={m.delegatorLead()}
		features={[
			m.delegatorFeatureRegistration(),
			m.delegatorFeatureAssignment(),
			m.delegatorFeaturePapers(),
			m.delegatorFeaturePayments(),
			m.delegatorFeatureSchedule(),
			m.delegatorFeatureMessages(),
			m.delegatorFeatureCertificates()
		]}
		openLabel={m.openDelegator()}
		href={INSTANCES.delegator}
		manual={MANUALS.delegator}
		selfHostHref={localizeHref(pathOf('selfHostDelegator'))}
		selfHostLabel={m.selfHostDelegator()}
		shots={[
			{ name: 'assignment-sighting', alt: m.shotDelegatorSighting() },
			{ name: 'dashboard-preparation', alt: m.shotDelegatorDashboard() },
			{ name: 'seat-planning', alt: m.shotDelegatorSeats() }
		]}
		clips={[{ name: 'assignment-sighting', label: m.clipDelegatorSighting(), class: 'w-full' }]}
	>
		{#snippet availability()}
			{m.delegatorAvailability()}
			<a href="mailto:{SUPPORT_EMAIL}" class="link font-bold">{SUPPORT_EMAIL}</a>.
			{m.delegatorAvailabilitySelfHost()}
		{/snippet}
	</AppSection>
	<InUse contributors={data.contributors} releases={data.releaseCount} />
	<NewsTeaser latest={data.latest} />
	<SelfHost />
</main>
