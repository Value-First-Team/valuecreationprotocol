/**
 * THE GLOSSARY'S WORDS: every Language of Value word whose home is this site, its page's text, and the order /glossary lists
 * them in. No word is written or listed here by hand.
 *
 * `vf-glossary-words` (@vf/value-path-core, run before every build) writes the two data files from approved canon: a word that
 * isn't approved, or is for the team only, never reaches them, and neither does a passage about us.
 *
 * A HALF-DONE MOVE STOPS THE BUILD. The words' home is one setting in @vf/brand. With it at its old value every link here would
 * send a reader to a page that forwards straight back, so a build that would do that stops and says which word.
 */
import type { TermBodyBlock, VocabTerm } from '@vf/recipes/vocabulary';
import { viewAddressOf, viewKeyOf } from '@vf/site-kit/view-address';
import BODIES from '@/data/value-vocabulary-bodies.json';
import VOCABULARY from '@/data/value-vocabulary.json';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { ENCODING_PAGES, METHODOLOGY_PAGES } from '@/lib/site';
import { GLOSSARY, wordHref } from '@/lib/word-address';

/** Every word with a page here, in canon's order. */
export const WORDS = VOCABULARY.cards as VocabTerm[];

/** Each word's page text. Canon's reader holds one back only when it can't be shown, and then the word isn't ready to publish. */
const TEXT = BODIES.bodies as unknown as Record<string, readonly TermBodyBlock[]>;

/** A word's address on this site. Two are served under newer names than canon's own (`viewAddressOf`). */
export const wordPath = (word: VocabTerm): string => `${GLOSSARY}/${viewAddressOf(word.slug)}`;

/** The last part of every word page's address. */
export const wordAddresses = (): string[] => WORDS.map((w) => viewAddressOf(w.slug)).sort();

/** The word at an address, or none. An old name is no word's address: vercel.json forwards it. */
export const wordAt = (address: string): VocabTerm | undefined => WORDS.find((w) => w.slug === viewKeyOf(address) && viewAddressOf(w.slug) === address);

export function wordText(word: VocabTerm): readonly TermBodyBlock[] {
  const text = TEXT[word.slug];
  if (!text?.length) throw new Error(`[glossary] ${word.slug} has no page text in value-vocabulary-bodies.json; the word isn't ready to publish.`);
  return text;
}

/** An opening sentence that only says where a word sits ("Layer 1 of The Five-Layer Model."). What it means comes after it. */
const PLACE =
  /^(?:An? (?:Core Framework|Foundational) Complexity Trap\.|Layer \d of |Value Loop stage\.|(?:An )?Interest Pipeline stage |Value Path stage \d|Value Cornerstone \(|TEACH value pair |The \w+ of VCP's five |One of the three pillars of the Woven Rope framework\.)/;
/** What a stage's text says between its place and its meaning. */
const STAGE_FACTS = /^(?:Partner: [^.]+\.|Guiding question: "[^"]+"|Mantra: "[^"]+")\s*/;
const SENTENCE = /^.+?[.!?]["”)]*(?=\s|$)/;

/** The words of a word's opening, less a label that stands before them ("The Belief:"). */
function openingWords(word: VocabTerm): string {
  return wordText(word)
    .slice(0, 2)
    .map((block) => {
      const runs = block.kind === 'list' ? block.items[0] : block.kind === 'paragraph' ? block.runs : [];
      const text = runs.map((r) => r.text).join('');
      const label = runs[0]?.strong ? runs[0].text : '';
      const rest = text.slice(label.length);
      return /:\s*$/.test(label) || rest.startsWith(' — ') ? rest.replace(/^ — /, '') : text;
    })
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * What a word means, for a search result or an assistant: the first sentence of its page's text. Where that sentence only says
 * where the word sits, the next one comes with it. The card's line speaks to the reader instead, so it isn't used here.
 */
export function wordMeaning(word: VocabTerm): string {
  let rest = openingWords(word);
  const take = () => {
    const sentence = rest.match(SENTENCE)?.[0];
    if (!sentence) throw new Error(`[glossary] ${word.slug}: no first sentence in its page text ("${rest.slice(0, 60)}").`);
    rest = rest.slice(sentence.length).trim();
    return sentence[0].toUpperCase() + sentence.slice(1);
  };
  const first = take();
  if (!PLACE.test(first)) return first;
  while (STAGE_FACTS.test(rest)) rest = rest.replace(STAGE_FACTS, '');
  return `${first} ${take()}`;
}

/** The longest a search description runs. */
const LONGEST = 300;

/**
 * A word page's search description: the word, then what it means. A sentence that already says the word stands alone.
 *
 * Every word here is on the page. A first sentence too long for a search result stops at the colon its list follows; the page's
 * structured data keeps it whole. Where the site's page of the same name already has that description, the next sentence comes
 * with it, so no two pages share one.
 */
export function wordDescription(word: VocabTerm): string {
  const meaning = wordMeaning(word);
  const said = meaning.slice(0, word.term.length + 12).includes(word.term) ? meaning : `${word.term} — ${meaning}`;
  if (said.length > LONGEST) return said.includes(': ') ? `${said.slice(0, said.indexOf(': '))}.` : said;
  if (!Object.values(PAGE_DESCRIPTIONS).includes(said)) return said;
  const next = openingWords(word).slice(meaning.length).trim().match(SENTENCE)?.[0];
  return next ? `${said} ${next}` : said;
}

for (const word of WORDS) {
  wordMeaning(word);
  if (wordHref(word.slug) !== wordPath(word)) {
    throw new Error(`[glossary] ${word.slug} has a page here, and @vf/brand says its home is ${wordHref(word.slug)}. Pin the release that moves the words.`);
  }
}

/**
 * The page on this site that a word is the name of, or that holds the drawing its text describes. A framework's part isn't here:
 * its page already names its framework and links it.
 */
export function pageOf(word: VocabTerm): { href: string; name: string; why: 'whole' | 'figure' } | undefined {
  // Trapped and Transformed are the two panels of the Five-Layer figure, which stands on that page.
  if (word.slug === 'trapped' || word.slug === 'transformed') return { href: '/five-layers', name: 'The Five-Layer Model', why: 'figure' };
  if (word.slug === 'value-creation-protocol') return { href: '/the-protocol', name: 'The Value Creation Protocol', why: 'whole' };
  const layer = ENCODING_PAGES.find((p) => p.href === (word.slug === 'value-first-lexicon' ? '/lexicon' : `/${word.slug}`));
  if (layer) return { href: layer.href, name: layer.label, why: 'whole' };
  const page = METHODOLOGY_PAGES.find((p) => p.term === word.slug);
  return page && { href: page.href, name: page.name, why: 'whole' };
}

const byName = (a: VocabTerm, b: VocabTerm) => a.term.localeCompare(b.term, 'en', { ignorePunctuation: true });
const partsOf = (slug: string) => WORDS.filter((w) => w.partOf === slug).sort((a, b) => (a.seq ?? 99) - (b.seq ?? 99));

export interface Framework {
  /** The framework's own word. */
  word: VocabTerm;
  parts: VocabTerm[];
}

/** The word list in its groups, less the words the Protocol's own list already carries (by canon slug). */
export function groupWords(listed: ReadonlySet<string>): { frameworks: Framework[]; rest: VocabTerm[]; stop: VocabTerm[] } {
  const others = WORDS.filter((w) => !listed.has(w.slug));
  const stop = others.filter((w) => w.cluster === 'value-trap').sort(byName);

  // A framework is a word with parts, or one with a page of its own on this site. The site's own pages come first, in the order
  // /methodology has them.
  const order = METHODOLOGY_PAGES.map((p) => p.term as string);
  const place = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);
  const frameworks = WORDS.map((word) => ({ word, parts: partsOf(word.slug).filter((p) => !listed.has(p.slug)) }))
    .filter(({ word, parts }) => parts.length > 0 || (order.includes(word.slug) && !listed.has(word.slug)))
    .sort((a, b) => place(a.word.slug) - place(b.word.slug) || byName(a.word, b.word));

  const placed = new Set([...stop, ...frameworks.flatMap((f) => [f.word, ...f.parts])].map((w) => w.slug));
  return { frameworks, rest: others.filter((w) => !placed.has(w.slug)).sort(byName), stop };
}
