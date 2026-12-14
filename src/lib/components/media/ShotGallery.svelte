<!--
	@component
	A row of small screenshots; clicking one opens it large in a dialog (native `<dialog>`: focus
	moves in and stays there, Escape closes, focus returns to the thumbnail). Arrow keys and the
	buttons step through the shots. Like `Screenshot`, every shot follows the theme.
-->
<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import Screenshot from './Screenshot.svelte';
	import type { ScreenshotApp } from './screenshots';

	type Shot = { name: string; alt: string };

	let { app, shots }: { app: ScreenshotApp; shots: Shot[] } = $props();

	let dialog: HTMLDialogElement | undefined = $state();
	let current = $state(0);
	const shot = $derived(shots[current]);

	function open(index: number) {
		current = index;
		dialog?.showModal();
	}

	function step(by: number) {
		current = (current + by + shots.length) % shots.length;
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight') step(1);
		else if (event.key === 'ArrowLeft') step(-1);
		else return;
		event.preventDefault();
	}

	/** A click on the backdrop (the dialog itself, outside its content) closes it */
	function onclick(event: MouseEvent) {
		if (event.target === dialog) dialog?.close();
	}
</script>

<ul class="grid grid-cols-3 gap-4">
	{#each shots as thumbnail, index (thumbnail.name)}
		<li>
			<button
				type="button"
				class="shot-thumbnail block w-full cursor-zoom-in"
				aria-label={m.shotEnlarge({ shot: thumbnail.alt })}
				aria-haspopup="dialog"
				onclick={() => open(index)}
			>
				<Screenshot {app} name={thumbnail.name} alt="" sizes="(min-width: 1024px) 20vw, 33vw" />
			</button>
		</li>
	{/each}
</ul>

<dialog bind:this={dialog} class="shot-lightbox" aria-label={shot.alt} {onkeydown} {onclick}>
	<figure class="flex flex-col gap-4">
		{#key shot.name}
			<Screenshot {app} name={shot.name} alt={shot.alt} sizes="90vw" eager />
		{/key}
		<figcaption class="flex flex-wrap items-center gap-3">
			<span class="flex-1">{shot.alt}</span>
			{#if shots.length > 1}
				<button
					type="button"
					class="btn btn-square btn-ghost"
					aria-label={m.shotPrevious()}
					onclick={() => step(-1)}
				>
					<i aria-hidden="true" class="ph-duotone ph-caret-left"></i>
				</button>
				<span class="tabular-nums" aria-live="polite">{current + 1} / {shots.length}</span>
				<button
					type="button"
					class="btn btn-square btn-ghost"
					aria-label={m.shotNext()}
					onclick={() => step(1)}
				>
					<i aria-hidden="true" class="ph-duotone ph-caret-right"></i>
				</button>
			{/if}
			<button
				type="button"
				class="btn btn-square btn-ghost"
				aria-label={m.close()}
				onclick={() => dialog?.close()}
			>
				<i aria-hidden="true" class="ph-duotone ph-x"></i>
			</button>
		</figcaption>
	</figure>
</dialog>
