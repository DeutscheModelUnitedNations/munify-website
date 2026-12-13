<!--
	@component
	An app's own symbol with its name set in Outfit bold next to it: how the site names CHASE and
	DELEGATOR wherever it talks about one of them (the full "MUNify …" lockup is for the suite).
	The symbol follows `--munify-logo` (blue on light grounds, white on navy).
-->
<script lang="ts">
	import { Logo } from '@deutschemodelunitednations/munify-brand';

	let {
		product,
		size = 'md',
		heading
	}: {
		product: 'chase' | 'delegator';
		size?: 'sm' | 'md' | 'lg' | 'xl';
		/** Render the name as this heading level */
		heading?: 'h2' | 'h3';
	} = $props();

	const NAMES = { chase: 'CHASE', delegator: 'DELEGATOR' } as const;
	const SIZES = {
		sm: { symbol: 'h-10', name: 'text-2xl', gap: 'gap-3' },
		md: { symbol: 'h-12', name: 'text-3xl', gap: 'gap-4' },
		lg: { symbol: 'h-16', name: 'text-4xl', gap: 'gap-5' },
		xl: { symbol: 'h-20 md:h-24', name: 'text-4xl md:text-5xl', gap: 'gap-5 md:gap-6' }
	} as const;

	const style = $derived(SIZES[size]);
</script>

<div class="flex items-center {style.gap}">
	<Logo {product} variant="symbol" class="{style.symbol} w-auto shrink-0" decorative />
	<svelte:element
		this={heading ?? 'span'}
		class="{style.name} leading-none font-bold tracking-[0.02em]"
		style="color: var(--munify-logo, #01548f)"
	>
		{NAMES[product]}
	</svelte:element>
</div>
