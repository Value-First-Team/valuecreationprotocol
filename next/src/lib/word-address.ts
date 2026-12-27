/**
 * WHERE A LANGUAGE OF VALUE WORD'S PAGE IS, as this site links it. `@vf/brand` holds the one list of which words are here and
 * which are on valuefirstteam.com, and the names two of them are served under; a word that is here is linked inside the site.
 */
import { termLeafHref } from '@vf/brand';
import { SITE } from '@/lib/site';

/** This site's word list, and what every word's address starts with. */
export const GLOSSARY = '/glossary';

/** A word's page: inside this site when the word is here, the whole address when it is on valuefirstteam.com. */
export function wordHref(slug: string): string {
  const address = termLeafHref(slug);
  return address.startsWith(`${SITE.url}/`) ? address.slice(SITE.url.length) : address;
}
