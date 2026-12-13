import { Marked } from 'marked';
import GithubSlugger from 'github-slugger';

/**
 * The subpages' Markdown (`content/<locale>/<page>.md`), rendered at build time: the pages are
 * prerendered, so no Markdown reaches the browser. Frontmatter holds `title` and `description`
 * (one `key: value` per line); headings get ids for anchors; links leaving the site open as usual
 * but carry `rel="noopener"`.
 */

export type ContentPage = {
	title: string;
	description: string;
	html: string;
	toc: { id: string; text: string }[];
};

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function parseFrontmatter(source: string): {
	fields: Record<string, string>;
	body: string;
} {
	const match = FRONTMATTER.exec(source);
	if (!match) return { fields: {}, body: source };
	const fields: Record<string, string> = {};
	for (const line of match[1].split(/\r?\n/)) {
		const field = /^([\w-]+):\s*(.*)$/.exec(line);
		if (field) fields[field[1]] = field[2].trim().replace(/^(['"])(.*)\1$/, '$2');
	}
	return { fields, body: source.slice(match[0].length) };
}

export function escapeHtml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

/** Text of an inline HTML fragment, for heading ids and the table of contents */
function textOf(html: string): string {
	return html
		.replace(/<[^>]+>/g, '')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
}

export function renderContent(source: string): ContentPage {
	const { fields, body } = parseFrontmatter(source);
	if (!fields.title) throw new Error('Content page without a title');
	const slugger = new GithubSlugger();
	const toc: ContentPage['toc'] = [];
	const marked = new Marked({
		gfm: true,
		renderer: {
			heading({ tokens, depth }) {
				const content = this.parser.parseInline(tokens);
				const text = textOf(content);
				const id = slugger.slug(text);
				if (depth === 2) toc.push({ id, text });
				return `<h${depth} id="${id}">${content}</h${depth}>\n`;
			},
			link({ href, title, tokens }) {
				const text = this.parser.parseInline(tokens);
				const titleAttribute = title ? ` title="${escapeHtml(title)}"` : '';
				const external = /^https?:/i.test(href) ? ' rel="noopener"' : '';
				return `<a href="${escapeHtml(href)}"${titleAttribute}${external}>${text}</a>`;
			},
			code({ text, lang }) {
				// Long lines scroll inside the block, which keyboard users reach with Tab
				const language = lang ? ` class="language-${escapeHtml(lang.split(/\s/)[0])}"` : '';
				return `<pre tabindex="0"><code${language}>${escapeHtml(text)}</code></pre>\n`;
			},
			table(token) {
				// Wide tables scroll on their own instead of widening the page
				const header = token.header.map((cell) => this.tablecell(cell)).join('');
				const rows = token.rows
					.map((row) => `<tr>${row.map((cell) => this.tablecell(cell)).join('')}</tr>`)
					.join('\n');
				return `<div class="table-scroll" tabindex="0"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
			}
		}
	});
	const html = marked.parse(body, { async: false });
	return { title: fields.title, description: fields.description ?? '', html, toc };
}
