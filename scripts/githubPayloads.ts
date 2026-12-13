import type { GithubRelease } from '../src/lib/releases/parse';

/** Whether an entry of GitHub's releases list carries what `releaseOf` reads. */
export function isGithubRelease(value: unknown): value is GithubRelease {
	return (
		typeof value === 'object' &&
		value !== null &&
		'tag_name' in value &&
		typeof value.tag_name === 'string' &&
		'html_url' in value &&
		typeof value.html_url === 'string'
	);
}

/** The logins of the people in GitHub's contributors list: users only, no bots. */
export function humanLogins(list: unknown): string[] {
	if (!Array.isArray(list)) return [];
	const logins: string[] = [];
	for (const entry of list) {
		if (typeof entry !== 'object' || entry === null) continue;
		if (!('login' in entry) || !('type' in entry)) continue;
		const login = String(entry.login);
		if (entry.type === 'User' && !login.endsWith('[bot]')) logins.push(login);
	}
	return logins;
}
