/**
 * The apps' clips: short recordings of a flow, made by the apps' screenshot pipelines
 * (`marketing/clips/<name>`, both themes, both locales) as MP4, WebM and a poster.
 * Path: `assets/clips/<app>/<locale>/<theme>/<name>.{mp4,webm,jpg}`; Vite fingerprints them.
 */
import type { ScreenshotApp, ScreenshotTheme } from './screenshots';

const FILES: Record<string, string> = import.meta.glob(
	'../../assets/clips/*/*/*/*.{mp4,webm,jpg}',
	{
		eager: true,
		import: 'default',
		query: '?url'
	}
);

export type ClipSources = { mp4: string; webm: string; poster: string };

/** A clip's files in the reader's locale and the given theme; a missing one fails the build */
export function clipOf({
	app,
	name,
	locale,
	theme
}: {
	app: ScreenshotApp;
	name: string;
	locale: string;
	theme: ScreenshotTheme;
}): ClipSources {
	const base = `../../assets/clips/${app}/${locale}/${theme}/${name}`;
	const file = (extension: string) => {
		const url = FILES[`${base}.${extension}`];
		if (!url) throw new Error(`Missing clip file ${base}.${extension}`);
		return url;
	};
	return { mp4: file('mp4'), webm: file('webm'), poster: file('jpg') };
}
