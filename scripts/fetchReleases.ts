/**
 * Refreshes `src/lib/data/releases.json`, the snapshot the site renders its news from: the
 * releases of CHASE and DELEGATOR and the number of people who contributed to them, from the
 * GitHub REST API (`GITHUB_TOKEN` raises the rate limit; it works without). The build reads only
 * the snapshot, so a failed fetch keeps the last one and never breaks a deploy.
 *
 *   bun scripts/fetchReleases.ts
 */
import { writeFile } from 'node:fs/promises';
import { APPS, byNewest, releaseOf, type App, type GithubRelease } from '../src/lib/releases/parse';
import { humanLogins, isGithubRelease } from './githubPayloads';
import { REPOSITORIES } from '../src/lib/releases/repositories';
import type { ReleaseSnapshot } from '../src/lib/releases/snapshot.server';

const SNAPSHOT = new URL('../src/lib/data/releases.json', import.meta.url);
const API = 'https://api.github.com';
const PAGES = 3;

function headers(): HeadersInit {
	const token = process.env.GITHUB_TOKEN;
	return {
		accept: 'application/vnd.github+json',
		'user-agent': 'munify-website-build',
		...(token ? { authorization: `Bearer ${token}` } : {})
	};
}

async function getJson(path: string): Promise<unknown> {
	const response = await fetch(`${API}${path}`, { headers: headers() });
	if (!response.ok) throw new Error(`${path} answered ${response.status}`);
	return response.json();
}

async function releasesOf(app: App) {
	const all: GithubRelease[] = [];
	for (let page = 1; page <= PAGES; page++) {
		const batch = await getJson(`/repos/${REPOSITORIES[app]}/releases?per_page=100&page=${page}`);
		if (!Array.isArray(batch)) throw new Error(`Releases of ${app} are not a list`);
		all.push(...batch.filter(isGithubRelease));
		if (batch.length < 100) break;
	}
	return all.map((release) => releaseOf({ app, release })).filter((release) => release !== null);
}

async function contributorsOf(app: App): Promise<string[]> {
	return humanLogins(await getJson(`/repos/${REPOSITORIES[app]}/contributors?per_page=100`));
}

try {
	const releases = (await Promise.all(APPS.map(releasesOf))).flat().sort(byNewest);
	const logins = new Set((await Promise.all(APPS.map(contributorsOf))).flat());
	const snapshot: ReleaseSnapshot = {
		fetchedAt: new Date().toISOString().slice(0, 10),
		contributors: logins.size,
		releases
	};
	await writeFile(SNAPSHOT, `${JSON.stringify(snapshot, null, '\t')}\n`);
	console.log(`Wrote ${releases.length} releases and ${logins.size} contributors`);
} catch (error) {
	console.warn('Fetching the releases failed; keeping the last snapshot', error);
}
