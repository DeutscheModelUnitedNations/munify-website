import type { Reroute } from '@sveltejs/kit/hooks';
import { deLocalizeUrl } from '#lib/paraglide/runtime';

// German has no prefix, English lives under `/en/`: both resolve to the same route
export const reroute: Reroute = (request) => deLocalizeUrl(request.url).pathname;
