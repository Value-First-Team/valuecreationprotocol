/**
 * The Value Graph's words for every page on this site that names it, read from the pinned @vf/value-path-core
 * snapshot and nowhere else, so /value-graph, /encoding-stack, /glossary and /sitemap say what the confirmed
 * reference says and move together with a pin bump:
 *
 * - `version`: the reference's Version line (the copy of its HubSpot Documentation record);
 * - `opening`: the reference's opening paragraphs as plain text (what it is, what it is built on, where it sits);
 * - `cardLine`: its card line, from the vocabulary's card flavor.
 *
 * Server Components only (it reads through lib/markdown.ts). Each read fails the build rather than print a stand-in.
 */
import { CARD_FLAVOR } from '@vf/value-path-core/vocab-data';
import { canonReferenceOpening, STAGED_FILES } from '@/lib/markdown';

/** A term's card line from the pinned snapshot; the build stops when the snapshot has none for it. */
export function cardLine(slug: string): string {
  const line = CARD_FLAVOR.find((c) => c.slug === slug)?.flavor;
  if (!line) throw new Error(`[value-graph] the pinned snapshot has no card line for ${slug}.`);
  return line;
}

const reference = canonReferenceOpening(STAGED_FILES.valueGraph);

export const VALUE_GRAPH = {
  version: reference.version,
  opening: reference.paragraphs.join(' '),
  cardLine: cardLine('value-graph'),
} as const;
