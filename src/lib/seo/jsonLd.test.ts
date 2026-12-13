import { describe, expect, it } from 'vitest';
import {
	itemList,
	jsonLdScript,
	organization,
	softwareApplication,
	techArticle,
	webSite
} from './jsonLd';

describe('jsonLd builders', () => {
	it('describes DMUN e.V. with the support contact', () => {
		expect(organization()).toMatchObject({
			'@type': 'Organization',
			contactPoint: { email: 'support@munify.cloud' }
		});
	});

	it('links the website to its publisher', () => {
		expect(webSite({ locale: 'en' })).toMatchObject({
			'@type': 'WebSite',
			inLanguage: 'en',
			publisher: { '@id': 'https://munify.cloud/#organization' }
		});
	});

	it('describes an app as free AGPL software with its repository', () => {
		expect(
			softwareApplication({
				name: 'MUNify CHASE',
				description: 'Chairing',
				url: 'https://chase.munify.cloud',
				repository: 'https://github.com/x/chase',
				locale: 'de'
			})
		).toMatchObject({
			'@type': 'SoftwareApplication',
			offers: { price: '0' },
			license: 'https://www.gnu.org/licenses/agpl-3.0.html',
			subjectOf: { codeRepository: 'https://github.com/x/chase' }
		});
	});

	it('numbers list items from one', () => {
		const list = itemList({
			name: 'Releases',
			items: [
				{ name: 'a', url: 'u' },
				{ name: 'b', url: 'v' }
			]
		});
		expect(list.itemListElement).toEqual([
			{ '@type': 'ListItem', position: 1, name: 'a', url: 'u' },
			{ '@type': 'ListItem', position: 2, name: 'b', url: 'v' }
		]);
	});

	it('builds a tech article', () => {
		expect(techArticle({ headline: 'h', description: 'd', url: 'u', locale: 'de' })).toMatchObject({
			'@type': 'TechArticle',
			headline: 'h'
		});
	});
});

describe('jsonLdScript', () => {
	it('wraps nodes in one graph and escapes <', () => {
		const script = jsonLdScript([{ '@type': 'Thing', name: '</script><b>' }]);
		expect(script.startsWith('<script type="application/ld+json">')).toBe(true);
		expect(script).not.toContain('</script><b>');
		expect(script).toContain('\\u003c/script>');
		const json: unknown = JSON.parse(
			script.replace('<script type="application/ld+json">', '').replace(/<\/script>$/, '')
		);
		expect(json).toMatchObject({
			'@context': 'https://schema.org',
			'@graph': [{ name: '</script><b>' }]
		});
	});
});
