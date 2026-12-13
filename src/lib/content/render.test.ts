import { describe, expect, it } from 'vitest';
import { escapeHtml, parseFrontmatter, renderContent } from './render';

const PAGE = `---
title: Impressum
description: "Wer hinter munify.cloud steht"
---

Intro with a [link](https://dmun.de) and an [internal one](/lizenz).

## Angaben gemäß § 5 DDG

Text.

### Unterpunkt

## Angaben gemäß § 5 DDG

| Variable | Pflicht |
| -------- | ------- |
| \`DATABASE_URL\` | ja |

\`\`\`yaml
image: <tag>
\`\`\`
`;

describe('parseFrontmatter', () => {
	it('reads key: value lines and strips quotes', () => {
		const { fields, body } = parseFrontmatter(PAGE);
		expect(fields).toEqual({ title: 'Impressum', description: 'Wer hinter munify.cloud steht' });
		expect(body.startsWith('\nIntro')).toBe(true);
	});

	it('leaves a source without frontmatter alone', () => {
		expect(parseFrontmatter('# Hi')).toEqual({ fields: {}, body: '# Hi' });
	});
});

describe('renderContent', () => {
	const page = renderContent(PAGE);

	it('takes title and description from the frontmatter', () => {
		expect(page.title).toBe('Impressum');
		expect(page.description).toBe('Wer hinter munify.cloud steht');
	});

	it('gives headings unique ids and lists h2s as the table of contents', () => {
		expect(page.html).toContain('<h2 id="angaben-gemäß--5-ddg">');
		expect(page.html).toContain('<h2 id="angaben-gemäß--5-ddg-1">');
		expect(page.html).toContain('<h3 id="unterpunkt">');
		expect(page.toc.map((entry) => entry.id)).toEqual([
			'angaben-gemäß--5-ddg',
			'angaben-gemäß--5-ddg-1'
		]);
	});

	it('marks external links noopener and keeps internal ones plain', () => {
		expect(page.html).toContain('<a href="https://dmun.de" rel="noopener">link</a>');
		expect(page.html).toContain('<a href="/lizenz">internal one</a>');
	});

	it('wraps tables so they scroll on their own', () => {
		expect(page.html).toContain('<div class="table-scroll" tabindex="0"><table>');
	});

	it('makes code blocks reachable by keyboard and escapes them', () => {
		expect(page.html).toContain(
			'<pre tabindex="0"><code class="language-yaml">image: &lt;tag&gt;</code></pre>'
		);
		expect(page.html).toContain('<code>DATABASE_URL</code>');
	});

	it('refuses a page without a title', () => {
		expect(() => renderContent('no frontmatter')).toThrow('without a title');
	});
});

describe('escapeHtml', () => {
	it('escapes markup characters', () => {
		expect(escapeHtml('<a href="x">&</a>')).toBe('&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
	});
});
