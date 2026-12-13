import { describe, expect, it } from 'vitest';
import { clipShouldPlay } from './clipPlayback';

describe('clipShouldPlay', () => {
	it('plays on screen', () => {
		expect(clipShouldPlay({ inView: true, reducedMotion: false, choice: undefined })).toBe(true);
	});

	it('stops off screen, whatever was chosen', () => {
		expect(clipShouldPlay({ inView: false, reducedMotion: false, choice: 'play' })).toBe(false);
	});

	it('waits for the reader when they asked for less motion', () => {
		expect(clipShouldPlay({ inView: true, reducedMotion: true, choice: undefined })).toBe(false);
		expect(clipShouldPlay({ inView: true, reducedMotion: true, choice: 'play' })).toBe(true);
	});

	it('keeps the reader’s pause', () => {
		expect(clipShouldPlay({ inView: true, reducedMotion: false, choice: 'pause' })).toBe(false);
	});
});
