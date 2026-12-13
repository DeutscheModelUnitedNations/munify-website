<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { cycleTheme, themeChoice } from '#lib/state/theme.svelte.js';
	import type { ThemeChoice } from '#lib/helpers/theme';

	const ICONS: Record<ThemeChoice, string> = {
		system: 'ph-desktop',
		light: 'ph-sun',
		dark: 'ph-moon'
	};
	const LABELS: Record<ThemeChoice, () => string> = {
		system: m.a11yThemeSystem,
		light: m.a11yThemeLight,
		dark: m.a11yThemeDark
	};

	const choice = $derived(themeChoice());
</script>

<!-- Cycles system → light → dark; the name says the scheme in use, not the next one -->
<button type="button" class="btn btn-ghost btn-sm text-inherit" onclick={cycleTheme}>
	<i aria-hidden="true" class="ph-duotone {ICONS[choice]}"></i>
	<span class="sr-only">{m.a11yTheme()}:</span>
	{LABELS[choice]()}
</button>
