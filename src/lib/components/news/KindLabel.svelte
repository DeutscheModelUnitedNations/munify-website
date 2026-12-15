<!--
	@component
	The kind of a change in release notes, as icon and word: new, improved, fixed and so on.
-->
<script lang="ts">
	let { label, icon }: { label: string; icon: string } = $props();
</script>

<span class="text-accent-blue inline-flex shrink-0 items-center gap-1 text-sm font-bold">
	<i aria-hidden="true" class="ph-duotone {icon}"></i>
	{label}
</span>
