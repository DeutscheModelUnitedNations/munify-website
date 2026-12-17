import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { NOT_FOUND, PAGES } from '../src/lib/site/pages';

const ORIGIN = 'https://munify.cloud';
/** Pages without structured data of their own */
const LEGAL = new Set<string>(['imprint', 'privacy', 'license']);

test.describe('every page', () => {
	for (const page of PAGES) {
		for (const locale of ['de', 'en'] as const) {
			const path = page[locale];
			test(`${path} has one h1, its title, canonical and alternates`, async ({ page: tab }) => {
				await tab.goto(path);
				await expect(tab.locator('html')).toHaveAttribute('lang', locale);
				await expect(tab.locator('h1')).toHaveCount(1);
				await expect(tab).toHaveTitle(/MUNify/);
				await expect(tab.locator('link[rel="canonical"]')).toHaveAttribute(
					'href',
					`${ORIGIN}${path}`
				);
				await expect(tab.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute(
					'href',
					`${ORIGIN}${page.de}`
				);
				await expect(tab.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
					'href',
					`${ORIGIN}${page.en}`
				);
				if (!LEGAL.has(page.id)) {
					await expect(tab.locator('script[type="application/ld+json"]').first()).toBeAttached();
				}
				await expect(tab.locator('main#main-content')).toHaveCount(1);
			});
		}
	}
});

test('the language switch keeps the page', async ({ page }) => {
	await page.goto('/neuigkeiten');
	const header = page.getByRole('banner');
	await header.getByRole('link', { name: 'English' }).click();
	await expect(page).toHaveURL(/\/en\/news$/);
	await header.getByRole('link', { name: 'Deutsch' }).click();
	await expect(page).toHaveURL(/\/neuigkeiten$/);
});

test('the header leads to the app sections of the home page', async ({ page }) => {
	await page.goto('/mitmachen');
	await page
		.getByRole('navigation', { name: 'Hauptnavigation' })
		.getByRole('link', { name: 'DELEGATOR' })
		.click();
	await expect(page).toHaveURL(/\/#delegator$/);
	await expect(page.locator('section#delegator h2')).toContainText('DELEGATOR');
});

test.describe('news', () => {
	test('filters by app and keeps the filter in the URL', async ({ page }) => {
		await page.goto('/neuigkeiten');
		await page.waitForLoadState('networkidle');
		const items = page.locator('main ol > li');
		const all = await items.count();
		expect(all).toBeGreaterThan(0);

		const chase = page.getByRole('button', { name: 'CHASE', exact: true });
		await chase.click();
		await expect(chase).toHaveAttribute('aria-pressed', 'true');
		await expect(page).toHaveURL(/\?app=chase$/);
		const onlyChase = await items.count();
		expect(onlyChase).toBeLessThan(all);
		await expect(items.filter({ hasText: 'DELEGATOR' })).toHaveCount(0);

		await page.getByRole('button', { name: 'Alle' }).click();
		await expect(page).toHaveURL(/\/neuigkeiten$/);
		await expect(items).toHaveCount(all);
	});

	test('opens with the filter a link names', async ({ page }) => {
		await page.goto('/en/news?app=delegator');
		await expect(page.getByRole('button', { name: 'DELEGATOR', exact: true })).toHaveAttribute(
			'aria-pressed',
			'true'
		);
		await expect(page.locator('main ol > li').filter({ hasText: 'CHASE' })).toHaveCount(0);
	});

	test('every release has the anchor the Slack announcements link to', async ({ page }) => {
		await page.goto('/neuigkeiten');
		const first = page.locator('main ol > li').first();
		const id = await first.getAttribute('id');
		expect(id).toMatch(/^(chase|delegator)-\d+\.\d+\.\d+/);
		await page.goto(`/en/news#${id}`);
		await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
	});

	test('the home page leads to the news of one app', async ({ page }) => {
		await page.goto('/');
		await page.locator('#neuigkeiten').getByRole('link', { name: 'Details zu CHASE' }).click();
		await expect(page).toHaveURL(/\/neuigkeiten\?app=chase$/);
		await expect(page.getByRole('button', { name: 'CHASE', exact: true })).toHaveAttribute(
			'aria-pressed',
			'true'
		);
		await expect(page.locator('main ol > li').filter({ hasText: 'DELEGATOR' })).toHaveCount(0);
	});

	test('folds the detailed changelog of a release until opened', async ({ page }) => {
		await page.goto('/neuigkeiten');
		const changelog = page
			.locator('main ol > li details')
			.filter({ hasText: /Ausführliches Änderungsprotokoll \(\d+ Pull Requests\)/ })
			.first();
		const pullRequest = changelog.getByRole('link', { name: /^\w+/ }).first();
		await expect(pullRequest).toBeHidden();
		await changelog.locator('summary').click();
		await expect(pullRequest).toBeVisible();
		await expect(pullRequest).toHaveAttribute('href', /github\.com\/.*\/pull\/\d+$/);
	});

	test('the home page shows the newest version of each app with its changelog', async ({
		page
	}) => {
		await page.goto('/en');
		const changelogs = page.getByRole('link', { name: /changelog/i });
		await expect(changelogs).toHaveCount(2);
		await expect(changelogs.first()).toHaveAttribute('href', /github\.com\/.*\/releases$/);
	});
});

test.describe('not found', () => {
	for (const [locale, path] of Object.entries(NOT_FOUND)) {
		test(`the ${locale} 404 page is kept out of search engines and leads home`, async ({
			page
		}) => {
			await page.goto(path);
			await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
			await page.locator('main').getByRole('link').first().click();
			await expect(page).toHaveURL(locale === 'de' ? /\/$/ : /\/en$/);
		});
	}
});

test('the sitemap lists every page in both languages, robots.txt points to it', async ({
	request
}) => {
	const sitemap = await (await request.get('/sitemap.xml')).text();
	for (const page of PAGES) {
		expect(sitemap).toContain(`<loc>${ORIGIN}${page.de}</loc>`);
		expect(sitemap).toContain(`<loc>${ORIGIN}${page.en}</loc>`);
	}
	expect(sitemap).not.toContain('404');
	const robots = await (await request.get('/robots.txt')).text();
	expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('no page is wider than the screen', async ({ page }) => {
		const wide: string[] = [];
		for (const path of [...PAGES.flatMap((entry) => [entry.de, entry.en]), NOT_FOUND.de]) {
			await page.goto(path);
			const { scroll, client } = await page.evaluate(() => ({
				scroll: document.documentElement.scrollWidth,
				client: document.documentElement.clientWidth
			}));
			if (scroll > client) wide.push(`${path}: ${scroll} > ${client}`);
		}
		expect(wide).toEqual([]);
	});

	test('the menu opens with readable links and leads to the page', async ({ page }) => {
		await page.goto('/');
		await page.getByRole('banner').getByText('Menü').click();
		const menu = page.getByRole('banner').getByRole('navigation', { name: 'Hauptnavigation' });
		const news = menu.getByRole('link', { name: 'Neuigkeiten' });
		await expect(news).toBeVisible();
		await expect(menu).toHaveCSS('opacity', '1');
		const { violations } = await new AxeBuilder({ page })
			.include('header details')
			.withRules(['color-contrast'])
			.analyze();
		expect(violations).toEqual([]);
		await news.click();
		await expect(page).toHaveURL(/\/neuigkeiten$/);
	});
});

test.describe('feature videos', () => {
	test('play muted once on screen, and leave the reader in charge', async ({ page }) => {
		await page.goto('/');
		const video = page.locator('#chase video');
		await expect(video).toHaveAttribute('controls', '');
		await video.scrollIntoViewIfNeeded();
		await expect
			.poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
			.toBe(false);
		expect(await video.evaluate((element: HTMLVideoElement) => element.muted)).toBe(true);
		// The reader pauses: scrolling away and back does not start it again
		await video.evaluate((element: HTMLVideoElement) => element.pause());
		await page.locator('#delegator').scrollIntoViewIfNeeded();
		await video.scrollIntoViewIfNeeded();
		await page.waitForTimeout(500);
		expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);
	});

	test("show the video of the reader's language", async ({ page }) => {
		const sourceOf = async (path: string) => {
			await page.goto(path);
			return page.locator('#delegator video source[type="video/mp4"]').getAttribute('src');
		};
		const german = await sourceOf('/');
		const english = await sourceOf('/en');
		expect(german).toBeTruthy();
		expect(english).not.toBe(german);
	});

	test('wait for the reader when they asked for less motion', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/en');
		const video = page.locator('#delegator video');
		await video.scrollIntoViewIfNeeded();
		await page.waitForTimeout(500);
		expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);
	});
});

test.describe('screenshots', () => {
	test('enlarge on click and step through in a dialog', async ({ page }) => {
		await page.goto('/en');
		const thumbnail = page
			.locator('#chase')
			.getByRole('button', { name: /^Enlarge screenshot: The speakers list/ });
		await thumbnail.click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expect(dialog).toHaveAccessibleName(/The speakers list/);
		await page.keyboard.press('ArrowRight');
		await expect(dialog).toHaveAccessibleName(/presentation view/);
		await dialog.getByRole('button', { name: 'Next screenshot' }).click();
		await expect(dialog).toHaveAccessibleName(/amendments/);
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
		await expect(thumbnail).toBeFocused();
	});
});

test.describe('home page motion', () => {
	test('the hero shows the whole MUNify symbol, inside the screen, once assembled', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto('/');
		const symbol = page.locator('.hero-chamber svg');
		await expect(symbol.locator('path')).toHaveCount(6);
		await expect(symbol.locator('.chamber-table')).toHaveCSS('opacity', '1', { timeout: 5000 });
		const box = await symbol.boundingBox();
		expect(box).not.toBeNull();
		if (!box) return;
		expect(box.x).toBeGreaterThan(0);
		expect(box.x + box.width).toBeLessThan(1440);
		expect(box.y + box.height).toBeLessThan(900);
	});

	test('the numbers in use count up to the kept facts', async ({ page }) => {
		await page.goto('/');
		const numbers = page.locator('#im-einsatz dd');
		await page.locator('#im-einsatz').scrollIntoViewIfNeeded();
		await expect(numbers.first()).toHaveText('3+', { timeout: 5000 });
		await expect(numbers.nth(1)).toHaveText('800+', { timeout: 5000 });
	});
});
