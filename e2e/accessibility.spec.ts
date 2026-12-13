import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { NOT_FOUND, PAGES } from '../src/lib/site/pages';

// axe-core over every page in both languages, and the keyboard paths it cannot judge. The default
// DMUN look keeps its pale semantic colours (a design decision), so contrast is checked in the
// high contrast variant (`#lib/helpers/contrast`), which is the one that has to pass.

const ROUTES = [...PAGES.flatMap((page) => [page.de, page.en]), NOT_FOUND.de, NOT_FOUND.en];

/** The serious and critical WCAG 2.2 A/AA violations on the page, one line each. */
async function violations(page: Page, { contrast }: { contrast: boolean }) {
	const builder = new AxeBuilder({ page }).withTags([
		'wcag2a',
		'wcag2aa',
		'wcag21a',
		'wcag21aa',
		'wcag22aa'
	]);
	if (!contrast) builder.disableRules(['color-contrast']);
	const { violations } = await builder.analyze();
	return violations
		.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
		.flatMap((violation) =>
			violation.nodes.map((node) => `${violation.id}: ${node.target.join(' ')}`)
		);
}

async function scan(page: Page, { contrast }: { contrast: boolean }) {
	// Content that moves in on scrolling is shown at once, as for anyone who asks for less motion
	await page.emulateMedia({ reducedMotion: 'reduce' });
	const found: string[] = [];
	for (const path of ROUTES) {
		await page.goto(path);
		await page.waitForLoadState('networkidle');
		found.push(...(await violations(page, { contrast })).map((line) => `${path} ${line}`));
	}
	return found;
}

test.describe('pages', () => {
	test('have no serious violations', async ({ page }) => {
		expect(await scan(page, { contrast: false })).toEqual([]);
	});

	for (const theme of ['light', 'dark']) {
		test(`pass contrast in high contrast, ${theme}`, async ({ page }) => {
			await page.addInitScript((theme) => {
				localStorage.setItem('contrast', 'more');
				localStorage.setItem('theme', theme);
			}, theme);
			expect(await scan(page, { contrast: true })).toEqual([]);
		});
	}
});

test('the first Tab reaches the skip link, which moves on to the content', async ({ page }) => {
	await page.goto('/');
	await page.waitForLoadState('networkidle');
	await page.keyboard.press('Tab');
	const skip = page.getByRole('link', { name: 'Zum Inhalt springen' });
	await expect(skip).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page.locator('main#main-content')).toBeFocused();
});

test('the high contrast toggle applies at once and stays chosen', async ({ page }) => {
	await page.goto('/');
	await page.waitForLoadState('networkidle');
	const toggle = page.getByRole('button', { name: 'Hoher Kontrast' });
	await expect(toggle).toHaveAttribute('aria-pressed', 'false');
	await toggle.click();
	await expect(toggle).toHaveAttribute('aria-pressed', 'true');
	await expect(page.locator('html')).toHaveAttribute('data-contrast', 'more');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-contrast', 'more');
});

test('the theme toggle cycles system, light and dark and stays chosen', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await page.waitForLoadState('networkidle');
	const toggle = page.getByRole('button', { name: /^Farbschema:/ });
	await expect(toggle).toHaveAccessibleName('Farbschema: System');
	await toggle.click();
	await expect(toggle).toHaveAccessibleName('Farbschema: Hell');
	await toggle.click();
	await expect(toggle).toHaveAccessibleName('Farbschema: Dunkel');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
