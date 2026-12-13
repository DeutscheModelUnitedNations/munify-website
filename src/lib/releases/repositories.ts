import type { App } from './parse';

export const REPOSITORIES: Record<App, string> = {
	chase: 'DeutscheModelUnitedNations/munify-chase',
	delegator: 'DeutscheModelUnitedNations/munify-delegator'
};

export function repositoryUrl(app: App): string {
	return `https://github.com/${REPOSITORIES[app]}`;
}

export function changelogUrl(app: App): string {
	return `${repositoryUrl(app)}/releases`;
}
