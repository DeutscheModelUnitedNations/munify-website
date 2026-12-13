import { SITE_ORIGIN } from './site';

/**
 * Structured data for search engines (schema.org as JSON-LD). Builders return plain objects;
 * `jsonLdScript` serialises one with `<` escaped, so no text can close the script element.
 */

export type JsonLd = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;

export function organization(): JsonLd {
	return {
		'@type': 'Organization',
		'@id': ORGANIZATION_ID,
		name: 'Deutsche Model United Nations (DMUN) e.V.',
		alternateName: 'DMUN e.V.',
		url: 'https://www.dmun.de',
		logo: `${SITE_ORIGIN}/brand/icon-512.png`,
		sameAs: ['https://github.com/DeutscheModelUnitedNations', 'https://www.dmun.de'],
		contactPoint: {
			'@type': 'ContactPoint',
			contactType: 'customer support',
			email: 'support@munify.cloud',
			availableLanguage: ['de', 'en']
		}
	};
}

export function webSite({ locale }: { locale: string }): JsonLd {
	return {
		'@type': 'WebSite',
		'@id': `${SITE_ORIGIN}/#website`,
		name: 'MUNify',
		url: `${SITE_ORIGIN}/`,
		inLanguage: locale,
		publisher: { '@id': ORGANIZATION_ID }
	};
}

export function softwareApplication({
	name,
	description,
	url,
	repository,
	locale
}: {
	name: string;
	description: string;
	url: string;
	repository: string;
	locale: string;
}): JsonLd {
	return {
		'@type': 'SoftwareApplication',
		name,
		description,
		url,
		applicationCategory: 'BusinessApplication',
		operatingSystem: 'Web',
		inLanguage: locale,
		isAccessibleForFree: true,
		license: 'https://www.gnu.org/licenses/agpl-3.0.html',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
		publisher: { '@id': ORGANIZATION_ID },
		sameAs: repository,
		// schema.org has no codeRepository on SoftwareApplication; SoftwareSourceCode carries it
		subjectOf: { '@type': 'SoftwareSourceCode', codeRepository: repository }
	};
}

export function techArticle({
	headline,
	description,
	url,
	locale
}: {
	headline: string;
	description: string;
	url: string;
	locale: string;
}): JsonLd {
	return {
		'@type': 'TechArticle',
		headline,
		description,
		url,
		inLanguage: locale,
		publisher: { '@id': ORGANIZATION_ID }
	};
}

export function itemList({
	name,
	items
}: {
	name: string;
	items: { name: string; url: string }[];
}): JsonLd {
	return {
		'@type': 'ItemList',
		name,
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			url: item.url
		}))
	};
}

/** One script with every node in a `@graph`; `<` escaped so the JSON cannot end the element */
export function jsonLdScript(nodes: JsonLd[]): string {
	const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(
		/</g,
		'\\u003c'
	);
	return `<script type="application/ld+json">${json}</script>`;
}
