/**
 * THE PROTOCOL'S OWN REFERENCE, AS /the-protocol PRINTS IT. Server only (build time).
 *
 * Which parts, and in what order, is Oracle's (MainBrain, the-protocol/what-belongs-on-it.md, 25 December 2026). Every passage is
 * read out of the reference in the pinned canon snapshot, with its team-only parts out; none is typed but the first paragraph of "Why VCP Exists". What this file changes is
 * never a word: a part that sits under "What is VCP?" there is a section of its own here, and names the reader can follow are links.
 *
 * LOUD ON PURPOSE. A part that is missing, or a list that is longer or shorter than the one that was read, stops the build.
 */
import { publicCanonText, publicTerm, renderCanonPassage, STAGED_FILES } from '@/lib/markdown';
import { Reader } from '@/lib/opening-lists';

const MASTER = STAGED_FILES.vcpCanonicalReference;
const reference = new Reader(MASTER, publicCanonText(MASTER).replace(/\r\n/g, '\n'));

/** The words under a heading, without the rule that closes a section. */
const part = (heading: RegExp): string => reference.under(heading).text.replace(/(?:\n+---)+\s*$/, '').trim();

/** The same words, with one of them made a link. The words have to be there, once. */
function linked(text: string, words: string, link: string): string {
  if (text.split(words).length !== 2) reference.fail(`the words "${words}" once`);
  return text.replace(words, link);
}

/** "What is VCP?", before its first sub-heading: two paragraphs. */
const definition = part(/^## What is VCP\?$/).split(/^### /m)[0].trim().split(/\n{2,}/);
if (definition.length !== 2) reference.fail(`a definition of two paragraphs (read ${definition.length})`);

/** For the page's opening, each paragraph's inside as HTML. */
export const DEFINITION_HTML: readonly string[] = definition.map(
  (p) => renderCanonPassage(p, MASTER).match(/^<p>([\s\S]+)<\/p>\s*$/)?.[1] ?? reference.fail('a definition of plain paragraphs'),
);
/** For the page's data: the whole definition as plain words. */
export const DEFINITION_TEXT = definition.join(' ').replace(/\*\*/g, '');

/** The five claims. Each name is its word page's own, so it links there by the site's one rule for a term (lib/markdown.ts). */
function claims(): string {
  let count = 0;
  const text = part(/^## What VCP Claims$/).replace(/^### (\d)\. (.+)$/gm, (_line, n: string, name: string) => {
    count += 1;
    const slug = name.toLowerCase().replace(/ /g, '-');
    if (Number(n) !== count || publicTerm(slug) !== name) reference.fail(`claim ${count} in order, under the name of its word page (read "${n}. ${name}")`);
    return `### ${n}. [[${slug}|${name}]]`;
  });
  if (count !== 5) reference.fail(`five claims (read ${count})`);
  return text;
}

/** What it is not: the points alone, as Oracle chose them. A fourth would be one nobody has read for this page. */
function notClaims(): string {
  const points = part(/^## What VCP Does Not Claim$/).split('\n').filter((l) => l.startsWith('- '));
  if (points.length !== 3) reference.fail(`three points on what VCP does not claim (read ${points.length})`);
  return points.join('\n');
}

function encodingStack(): string {
  const text = part(/^## VCP and the Encoding Stack$/);
  const see = text.match(/^See: .+$/m)?.[0] ?? reference.fail('a "See:" line on the encoding stack');
  const links: ReadonlyArray<readonly [string, string]> = [
    ['the Value-First Lexicon reference', '/lexicon'],
    ['the VCP-Lang reference', '/vcp-lang'],
    ['the Value Graph reference', '/value-graph'],
  ];
  return text.replace(see, links.reduce((line, [words, page]) => linked(line, words, words.replace(/^the (.+)$/, `the [$1](${page})`)), see));
}

/**
 * The first paragraph of "Why VCP Exists" on this page: two sentences of the retired positioning paper, as they stood in it,
 * put here when /positioning came down. The reference does not hold them, so they are typed; its own text follows them.
 */
const WHY_FIRST =
  'The point is what capability makes possible for the humans on both sides of it — the customers being served, the teams doing the serving, the organizations holding the whole thing together. Capability without a way to direct it toward value is just velocity in a random direction.';

const SECTIONS: ReadonlyArray<readonly [title: string, text: string]> = [
  ['VCP in the Protocol Stack', part(/^### VCP in the Protocol Stack$/)],
  ['Why VCP Exists', `${WHY_FIRST}\n\n${part(/^### Why VCP Exists$/)}`],
  ['What VCP Claims', claims()],
  ['What VCP Does Not Claim', notClaims()],
  ['VCP and the Encoding Stack', encodingStack()],
  // The reference points to its own section on the two names, which this site prints as a page.
  ['VCP and Existing Value-First Canon', linked(part(/^## VCP and Existing Value-First Canon$/), '(see Disambiguation)', '(see [Disambiguation](/cvp-vs-vcp))')],
];

/** Everything under the opening, as HTML. */
export const SECTIONS_HTML = renderCanonPassage(SECTIONS.map(([title, text]) => `## ${title}\n\n${text}`).join('\n\n'), MASTER);
