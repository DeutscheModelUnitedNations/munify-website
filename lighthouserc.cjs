// Lighthouse CI against the built site (`bun run build` first): the plan's bar is 95 in every
// category. Performance only warns, as shared CI runners vary too much to gate on it.
module.exports = {
	ci: {
		collect: {
			staticDistDir: './build',
			url: [
				'http://localhost/index.html',
				'http://localhost/en.html',
				'http://localhost/neuigkeiten.html',
				'http://localhost/selbst-hosten/delegator.html'
			],
			numberOfRuns: 1,
			settings: { chromeFlags: '--no-sandbox --headless=new' }
		},
		assert: {
			assertions: {
				'categories:performance': ['warn', { minScore: 0.95 }],
				'categories:accessibility': ['error', { minScore: 0.95 }],
				'categories:best-practices': ['error', { minScore: 0.95 }],
				'categories:seo': ['error', { minScore: 0.95 }]
			}
		},
		upload: { target: 'filesystem', outputDir: './.lighthouseci' }
	}
};
