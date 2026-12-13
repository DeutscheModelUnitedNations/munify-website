/** The site's name as the brand writes it. */
const SITE_NAME = 'MUNify';

/** `<page> – MUNify`; the home page passes no page and gets the site name with its claim. */
export function pageTitle({ page, claim }: { page?: string; claim?: string }) {
	if (page) return `${page} – ${SITE_NAME}`;
	return claim ? `${SITE_NAME} – ${claim}` : SITE_NAME;
}
