import type { Picture } from '@sveltejs/enhanced-img';

/**
 * The apps' screenshots, taken from their manuals' screenshot pipelines (both themes, both
 * locales), turned into AVIF/WebP `srcset`s by `@sveltejs/enhanced-img` at build time.
 * Path: `assets/screenshots/<app>/<locale>/<theme>/<name>.jpg`.
 */
const PICTURES: Record<string, Picture> = import.meta.glob('../../assets/screenshots/*/*/*/*.jpg', {
	eager: true,
	import: 'default',
	query: { enhanced: true, w: '1600;1200;800;480' }
});

export type ScreenshotApp = 'chase' | 'delegator';
export type ScreenshotTheme = 'light' | 'dark';

function screenshotKey({
	app,
	name,
	locale,
	theme
}: {
	app: ScreenshotApp;
	name: string;
	locale: string;
	theme: ScreenshotTheme;
}) {
	return `../../assets/screenshots/${app}/${locale}/${theme}/${name}.jpg`;
}

/** A screenshot in the reader's locale and the given theme; a missing one fails the build */
export function screenshotOf(options: {
	app: ScreenshotApp;
	name: string;
	locale: string;
	theme: ScreenshotTheme;
}): Picture {
	const picture = PICTURES[screenshotKey(options)];
	if (!picture) throw new Error(`Missing screenshot ${screenshotKey(options)}`);
	return picture;
}
