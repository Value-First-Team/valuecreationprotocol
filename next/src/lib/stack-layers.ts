/**
 * The encoding stack's three layers, in their confirmed references' own words, for every page on this site that
 * names them. Read from the pinned @vf/value-path-core snapshot and nowhere else, so /lexicon, /vcp-lang,
 * /value-graph, /encoding-stack, /glossary, /sitemap and the home page say what each reference says, and all move
 * together with a pin bump:
 *
 * - `version`: the reference's Version line (the copy of its HubSpot Documentation record);
 * - `opening`: the reference's opening paragraphs, before its first rule, as plain text;
 * - `firstSentence`: the opening's first sentence (the walks' "the reference's first sentence");
 * - `cardLine`: its card line, from the vocabulary's card flavor.
 *
 * Server Components only (it reads through lib/markdown.ts). Each read fails the build rather than print a stand-in.
 */
import { canonReferenceOpening, STAGED_FILES } from '@/lib/markdown';
import { cardLine } from '@/lib/card-lines';

/** "2026-12-04" as the spec pages write their dates: "4 December 2026". */
export function dayMonthYear(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const month = new Date(Date.UTC(y, m - 1, d)).toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' });
  return `${d} ${month} ${y}`;
}

export interface StackLayerWords {
  version: string;
  opening: string;
  firstSentence: string;
  cardLine: string;
}

function layerWords(master: string, slug: string): StackLayerWords {
  const { version, paragraphs } = canonReferenceOpening(master);
  const firstSentence = paragraphs[0].split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
  if (!firstSentence) throw new Error(`[stack-layers] ${master}: no first sentence.`);
  return { version, opening: paragraphs.join(' '), firstSentence, cardLine: cardLine(slug) };
}

/** Layer A. */
export const LEXICON = layerWords(STAGED_FILES.lexicon, 'value-first-lexicon');
/** Layer B. */
export const VCP_LANG = layerWords(STAGED_FILES.vcpLang, 'vcp-lang');
/** Layer C. */
export const VALUE_GRAPH = layerWords(STAGED_FILES.valueGraph, 'value-graph');
