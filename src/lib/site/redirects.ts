/**
 * Where the pages of the old Docusaurus site went. Docusaurus served English unprefixed and
 * German under `/de/`; this site turns that around, so an unprefixed old path goes to the English
 * target and a `/de/` one to the German. nginx answers each with a 301 (`nginxRedirectMap`,
 * written into the image by `scripts/nginxRedirects.ts`).
 */
import { MANUALS } from '#lib/data/facts';
import { pageById, type PageId } from './pages';

type Locale = 'de' | 'en';

/** The doc ids of the old site's manuals (file paths under `docs-<app>/user-manual/`). */
const OLD_CHASE_MANUAL = [
	'introduction',
	'roles-overview',
	'admin/attendance-statistics',
	'admin/committees-delegations',
	'admin/conference-setup',
	'admin/getting-started',
	'admin/importing-delegator',
	'admin/nsa-management',
	'admin/users-roles',
	'chair/agenda-status',
	'chair/ai-assistance',
	'chair/amendments-review',
	'chair/committee-setup',
	'chair/getting-started',
	'chair/presentation-mode',
	'chair/resolutions',
	'chair/roll-call-attendance',
	'chair/speakers-list',
	'chair/statistics',
	'chair/voting',
	'chair/whiteboard',
	'participant/amendments',
	'participant/attendance',
	'participant/committee-overview',
	'participant/getting-started',
	'participant/resolutions-basics',
	'participant/speakers-list',
	'participant/sponsorship-share-codes',
	'participant/statistics',
	'participant/voting',
	'participant/writing-resolutions'
] as const;

/**
 * DELEGATOR's manual was rewritten around the team area: the old role chapters map onto the new
 * pages that cover the same work.
 */
const DELEGATOR_MANUAL_MOVES: Record<string, string> = {
	introduction: 'introduction',
	'roles-overview': 'introduction',
	'admin/getting-started': 'team/overview',
	'admin/conference-configuration': 'team/configuration',
	'admin/reporting': 'team/participants',
	'participant-care/getting-started': 'team/participants',
	'participant-care/participant-support': 'team/participants',
	'participant-care/project-management': 'team/overview',
	'participant/getting-started': 'participant/account',
	'participant/registration': 'participant/registration',
	'participant/application-status': 'participant/dashboard',
	'reviewer/getting-started': 'team/paper-hub',
	'reviewer/review-queue': 'team/paper-hub',
	'reviewer/evaluation-criteria': 'team/paper-hub',
	'supervisor/getting-started': 'participant/dashboard',
	'supervisor/group-registration': 'participant/registration',
	'supervisor/delegation-management': 'participant/dashboard'
};

const OLD_TOOLS_PAGES = [
	'badge-generator/getting-started',
	'badge-generator/customization',
	'badge-generator/templates',
	'streamline/getting-started',
	'streamline/configuration',
	'developer/setup',
	'developer/contributing'
] as const;

/** Old pages outside the docs, by their unprefixed path. */
const OLD_PAGES = ['/about', '/imprint', '/privacy', '/chase', '/delegator', '/tools'];

function chaseManual(slug: string | null): string {
	return slug ? `${MANUALS.chase}/user-manual/${slug}` : MANUALS.chase;
}

function delegatorManual({ slug, locale }: { slug: string | null; locale: Locale }): string {
	const base = locale === 'de' ? MANUALS.delegator : MANUALS.delegator.replace('/docs', '/en/docs');
	return slug ? `${base}/user-manual/${slug}` : base;
}

function onSite({ id, locale, hash }: { id: PageId; locale: Locale; hash?: string }): string {
	return `${pageById(id)[locale]}${hash ? `#${hash}` : ''}`;
}

function sectionOf(rest: string): { section: string; tail: string } {
	const [section = '', ...tail] = rest.split('/');
	return { section, tail: tail.join('/') };
}

function chaseTarget({ tail, locale }: { tail: string; locale: Locale }): string {
	if (tail === '') return onSite({ id: 'home', locale, hash: 'chase' });
	if (tail === 'faq') return `${MANUALS.chase}/faq`;
	if (tail.startsWith('selfhost')) return onSite({ id: 'selfHostChase', locale });
	const slug = tail.replace(/^user-manual\/?/, '');
	return chaseManual(OLD_CHASE_MANUAL.find((known) => known === slug) ?? null);
}

function delegatorTarget({ tail, locale }: { tail: string; locale: Locale }): string {
	if (tail === '') return onSite({ id: 'home', locale, hash: 'delegator' });
	if (tail.startsWith('selfhost')) return onSite({ id: 'selfHostDelegator', locale });
	if (tail.startsWith('developer')) return onSite({ id: 'contribute', locale });
	const slug = tail.replace(/^user-manual\/?/, '');
	return delegatorManual({ slug: DELEGATOR_MANUAL_MOVES[slug] ?? null, locale });
}

const SECTION_TARGETS: Record<string, (options: { tail: string; locale: Locale }) => string> = {
	chase: chaseTarget,
	delegator: delegatorTarget,
	tools: ({ tail, locale }) =>
		tail.startsWith('developer')
			? onSite({ id: 'contribute', locale })
			: onSite({ id: 'home', locale, hash: 'mehr' }),
	blog: ({ locale }) => onSite({ id: 'news', locale }),
	about: ({ locale }) => onSite({ id: 'home', locale }),
	imprint: ({ locale }) => onSite({ id: 'imprint', locale }),
	privacy: ({ locale }) => onSite({ id: 'privacy', locale })
};

/**
 * Where an old URL path went, or null when it is not one of the old site's (and so is answered
 * by this site as it is). Takes the path without query; a trailing slash or `.html` is ignored.
 */
export function resolveOldPath(path: string): string | null {
	const clean = path.replace(/\.html$/, '').replace(/\/+$/, '');
	const german = clean === '/de' || clean.startsWith('/de/');
	const locale: Locale = german ? 'de' : 'en';
	const rest = (german ? clean.slice(3) : clean).replace(/^\//, '');
	if (german && rest === '') return onSite({ id: 'home', locale });
	const { section, tail } = sectionOf(rest);
	const target = SECTION_TARGETS[section];
	return target ? target({ tail, locale }) : null;
}

/** Every path the last Docusaurus build served, in both languages. */
export function oldPaths(): string[] {
	const unprefixed = [
		...OLD_PAGES,
		'/blog',
		'/chase/faq',
		'/chase/selfhost/getting-started',
		...OLD_CHASE_MANUAL.map((slug) => `/chase/user-manual/${slug}`),
		...Object.keys(DELEGATOR_MANUAL_MOVES).map((slug) => `/delegator/user-manual/${slug}`),
		'/delegator/selfhost/getting-started',
		'/delegator/developer/setup',
		'/delegator/developer/contributing',
		...OLD_TOOLS_PAGES.map((slug) => `/tools/${slug}`)
	];
	return [...unprefixed, '/de', ...unprefixed.map((path) => `/de${path}`)];
}

/**
 * The body of an nginx `map $uri $old_site_target { … }` block: the exact old pages first (with
 * and without trailing slash), then a regex per old section so pages the table does not know
 * (category indexes, blog posts) still land in the right place. `/` and `/imprint`-style paths
 * this site serves itself are left out.
 */
export function nginxRedirectMap(): string {
	const lines: string[] = [];
	for (const path of oldPaths()) {
		const target = resolveOldPath(path);
		if (!target) continue;
		lines.push(`\t${path} ${target};`, `\t${path}/ ${target};`);
	}
	for (const [prefix, locale] of [
		['/de/', 'de'],
		['/', 'en']
	] as const) {
		for (const section of ['chase', 'delegator', 'tools', 'blog']) {
			const sample = `${prefix}${section}/user-manual/unknown`;
			const fallback =
				section === 'chase' || section === 'delegator'
					? resolveOldPath(sample)
					: resolveOldPath(`${prefix}${section}/x`);
			lines.push(`\t~^${prefix}${section}/ ${fallback ?? '/'};`);
		}
		if (locale === 'de') lines.push(`\t~^/de/ ${resolveOldPath('/de')};`);
	}
	return `${lines.join('\n')}\n`;
}
