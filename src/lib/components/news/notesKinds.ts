import { m } from '#lib/paraglide/messages';
import type { NotesItem } from '#lib/releases/parse';

/** Word and icon of each kind of item in release notes */
export const NOTES_KINDS: Record<NotesItem['kind'], { label: () => string; icon: string }> = {
	new: { label: m.changeFeature, icon: 'ph-sparkle' },
	improved: { label: m.notesImproved, icon: 'ph-trend-up' }
};
