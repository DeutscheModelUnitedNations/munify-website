/**
 * Whether a clip runs: only while on screen, never on its own for readers who asked for less
 * motion, and never against the reader's own pause or play.
 */
export function clipShouldPlay({
	inView,
	reducedMotion,
	choice
}: {
	inView: boolean;
	reducedMotion: boolean;
	/** What the reader chose with the button, `undefined` until they did */
	choice: 'play' | 'pause' | undefined;
}) {
	if (!inView) return false;
	if (choice) return choice === 'play';
	return !reducedMotion;
}
