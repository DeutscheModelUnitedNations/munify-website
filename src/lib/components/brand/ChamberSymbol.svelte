<!--
	@component
	The MUNify symbol from the brand package, drawn piece by piece so it can assemble itself: each
	bench flies in from outside towards the table, the table lands last. It ends exactly on the
	mark: never rotated, the gaps untouched (GUIDELINES §6). Reduced motion: it is just there.
	Decorative.
-->
<script lang="ts">
	import { markOf } from '@deutschemodelunitednations/munify-brand';
	import { chamberPieces, pathOf } from '#lib/helpers/chamber';

	let { class: className = '' }: { class?: string } = $props();

	const mark = markOf({ product: 'munify', variant: 'symbol' });
	const pieces = chamberPieces(pathOf(mark.body));
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox={mark.viewBox}
	fill="currentColor"
	aria-hidden="true"
	class="chamber overflow-visible {className}"
	style:color="var(--munify-logo, #01548F)"
>
	{#each pieces as piece, index (piece.d)}
		<path
			fill-rule="evenodd"
			d={piece.d}
			style:--dx={piece.dx}
			style:--dy={piece.dy}
			style:--i={index}
			class={piece.dx === 0 && piece.dy === 0 ? 'chamber-table' : 'chamber-bench'}
		/>
	{/each}
</svg>
