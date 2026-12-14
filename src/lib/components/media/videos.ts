/**
 * The apps' feature videos, recorded and composed by the apps' screenshot pipelines
 * (`marketing/video`, light theme, English and German) as MP4, WebM and a poster.
 * Path: `assets/videos/<app>/<locale>/video.{mp4,webm,jpg}`; Vite fingerprints them.
 */
import type { ScreenshotApp } from './screenshots';

const FILES: Record<string, string> = import.meta.glob(
	'../../assets/videos/*/*/video.{mp4,webm,jpg}',
	{
		eager: true,
		import: 'default',
		query: '?url'
	}
);

export type VideoSources = { mp4: string; webm: string; poster: string };

/** An app's video in the reader's locale; a missing file fails the build */
export function videoOf({ app, locale }: { app: ScreenshotApp; locale: string }): VideoSources {
	const base = `../../assets/videos/${app}/${locale}/video`;
	const file = (extension: string) => {
		const url = FILES[`${base}.${extension}`];
		if (!url) throw new Error(`Missing video file ${base}.${extension}`);
		return url;
	};
	return { mp4: file('mp4'), webm: file('webm'), poster: file('jpg') };
}
