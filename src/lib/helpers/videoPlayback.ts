/**
 * Whether the feature video plays on its own: once it is on screen, never for readers who asked
 * for less motion, never again once it ended, and never against the reader: once they used its
 * controls (play, pause, seek), the video is theirs and only they start or stop it.
 */
export function videoAutoplay({
	inView,
	reducedMotion,
	ended,
	readerTookOver
}: {
	inView: boolean;
	reducedMotion: boolean;
	/** The video reached its end (it stops on the outro card) */
	ended: boolean;
	/** The reader used the video's own controls */
	readerTookOver: boolean;
}): 'play' | 'pause' | 'leave' {
	if (readerTookOver || reducedMotion || ended) return 'leave';
	return inView ? 'play' : 'pause';
}
