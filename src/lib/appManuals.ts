/**
 * The user manuals live inside the apps now (`/docs` of CHASE and DELEGATOR), next to the pages
 * they explain. This site links there instead of keeping a copy that drifts apart.
 */
export const CHASE_MANUAL = 'https://chase.munify.cloud/docs';
export const DELEGATOR_MANUAL = 'https://delegator.munify.cloud/docs';

/** CHASE picks the reader's language itself, the URL has no locale. */
export function chaseManual(page = 'user-manual/introduction') {
  return `${CHASE_MANUAL}/${page}`;
}

/** DELEGATOR's manual is German at `/docs` and English at `/en/docs`. */
export function delegatorManual(locale: string, page = 'user-manual/introduction') {
  const base = locale === 'de' ? DELEGATOR_MANUAL : DELEGATOR_MANUAL.replace('/docs', '/en/docs');
  return `${base}/${page}`;
}

