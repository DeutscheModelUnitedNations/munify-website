import { defineConfig, devices } from '@playwright/test';

// The suite runs against the prerendered site, served by `vite preview` from `build/`.
// `E2E_SERVER=preview` serves the build already there instead of building again.
const PORT = Number(process.env.E2E_PORT ?? 4173);
const build = process.env.E2E_SERVER === 'preview' ? '' : 'bun run build && ';

export default defineConfig({
	testDir: './e2e',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: {
		baseURL: `http://localhost:${PORT}`,
		trace: 'retain-on-failure'
	},
	projects: [
		{
			name: 'chromium',
			use: {
				...devices['Desktop Chrome'],
				// A Chromium installed elsewhere (a cloud container's), instead of `playwright install`
				launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined }
			}
		}
	],
	webServer: {
		command: `${build}bun run preview -- --port ${PORT} --strictPort`,
		port: PORT,
		reuseExistingServer: !process.env.CI,
		timeout: 180_000
	}
});
