import { expect, test } from '@playwright/test';

test('German is served at the root, English under /en', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('lang', 'de');
	await expect(page).toHaveTitle('MUNify – Offene Software für Model United Nations');

	await page.getByRole('banner').getByRole('link', { name: 'English' }).click();
	await expect(page).toHaveURL(/\/en$/);
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await expect(page).toHaveTitle('MUNify – Open software for Model United Nations');
	await expect(page.getByRole('banner').getByRole('link', { name: 'English' })).toHaveAttribute(
		'aria-current',
		'true'
	);
});
