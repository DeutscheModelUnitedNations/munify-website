import { describe, expect, it } from 'vitest';
import { videoAutoplay } from './videoPlayback';

const base = { inView: true, reducedMotion: false, ended: false, readerTookOver: false };

describe('videoAutoplay', () => {
	it('plays while on screen and pauses off screen', () => {
		expect(videoAutoplay(base)).toBe('play');
		expect(videoAutoplay({ ...base, inView: false })).toBe('pause');
	});

	it('leaves the video alone for readers who asked for less motion', () => {
		expect(videoAutoplay({ ...base, reducedMotion: true })).toBe('leave');
		expect(videoAutoplay({ ...base, inView: false, reducedMotion: true })).toBe('leave');
	});

	it('does not start again once it ended', () => {
		expect(videoAutoplay({ ...base, ended: true })).toBe('leave');
	});

	it('leaves the video to the reader once they used its controls', () => {
		expect(videoAutoplay({ ...base, readerTookOver: true })).toBe('leave');
		expect(videoAutoplay({ ...base, inView: false, readerTookOver: true })).toBe('leave');
	});
});
