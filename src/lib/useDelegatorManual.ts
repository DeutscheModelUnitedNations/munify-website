import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { delegatorManual } from './appManuals';

/** `delegatorManual` in the language the reader has this site in */
export function useDelegatorManual() {
  const { i18n } = useDocusaurusContext();
  return (page?: string) => delegatorManual(i18n.currentLocale, page);
}
