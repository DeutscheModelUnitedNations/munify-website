/** A counted number; `atLeast` shows it as a lower bound ("800+") */
export type Fact = { value: number; atLeast?: boolean } | null;

/**
 * Numbers about MUNify kept by hand (plan: "In use"). A fact without a value is not shown, so
 * fill one in when it is known and set `updated` to the day it was counted.
 */
export const FACTS = {
	updated: '2026-12-14',
	conferences: { value: 3, atLeast: true },
	users: { value: 800, atLeast: true },
	papers: null
} satisfies { updated: string } & Record<'conferences' | 'users' | 'papers', Fact>;

/** The conferences shown in "In use", with their websites */
export const CONFERENCES = [
	{ id: 'mun-sh', short: 'MUN-SH', url: 'https://www.mun-sh.de' },
	{ id: 'munbw', short: 'MUNBW', url: 'https://www.munbw.de' }
] as const;

/** The other MUNify tools, mentioned with their repositories only (no hosted instances) */
export const TOOLS = [
	{
		id: 'badgeGenerator',
		name: 'Badge Generator',
		url: 'https://github.com/DeutscheModelUnitedNations/badgeGenerator'
	},
	{
		id: 'streamline',
		name: 'Streamline',
		url: 'https://github.com/DeutscheModelUnitedNations/munify-streamline'
	}
] as const;

export const INSTANCES = {
	chase: 'https://chase.munify.cloud',
	delegator: 'https://delegator.munify.cloud'
} as const;

export const MANUALS = {
	chase: 'https://chase.munify.cloud/docs',
	delegator: 'https://delegator.munify.cloud/docs'
} as const;

export const SUPPORT_EMAIL = 'support@munify.cloud';
export const GITHUB_ORG = 'https://github.com/DeutscheModelUnitedNations';
