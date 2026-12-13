/** A calendar day (`2026-12-12`) in the reader's language: "12. Dezember 2026", "12 December 2026" */
export function formatDay({ day, locale }: { day: string; locale: string }): string {
	const date = new Date(`${day}T12:00:00Z`);
	if (Number.isNaN(date.getTime())) return day;
	return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'de-DE', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(date);
}
