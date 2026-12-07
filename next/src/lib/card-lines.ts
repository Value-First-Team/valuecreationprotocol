/**
 * A term's card line, read from the pinned @vf/value-path-core vocabulary (its card flavor), and nowhere else.
 * Pure data: no file read and no React, so a content module (lib/language-of-value.ts) can use it as well as the
 * server pages. The build stops when the snapshot has no line for a slug, so no page prints a stand-in.
 */
import { CARD_FLAVOR } from '@vf/value-path-core/vocab-data';

export function cardLine(slug: string): string {
  const line = CARD_FLAVOR.find((c) => c.slug === slug)?.flavor;
  if (!line) throw new Error(`[card-lines] the pinned snapshot has no card line for ${slug}.`);
  return line;
}
