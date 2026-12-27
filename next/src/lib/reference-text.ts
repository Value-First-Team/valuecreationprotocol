/**
 * THE REFERENCES AS PLAIN TEXT, for a reader's own assistant ("Give this to your AI"): one file for each at `{its page}.md`,
 * and all of them in /value-creation-protocol.md. Server only (build time); served by app/[reference]/route.ts.
 *
 * Each is the reference in the pinned canon snapshot as a public reader sees it: team-only blocks and comments out, a file
 * name as the reference it names, a wikilink as its words. Nothing is written here but the few lines that say what the file is.
 *
 * NOTHING OF OURS LEAVES IN A FILE. `ours` is read over every finished text, and one hit stops the build with the line: a file
 * name or path, a record number, a field name, a seat's name, or a heading we keep a document under.
 */
import { publicCanonText, publicTerm, withReferenceNames, withValueConversationsLink } from '@/lib/markdown';
import { PROTOCOL_VERSION, SITE } from '@/lib/site';

interface Reference {
  /** The canon master. */
  master: string;
  /** The page it stands for; its file is this address with `.md`. */
  page: string;
  /** Where the full reference is printed, when that is another page. */
  printed?: string;
}

const PROTOCOL = 'vcp-canonical-reference.md';

/** In the order the one file carries them: the Protocol, its three layers, the frameworks, and the platform it runs on. */
const REFERENCES: readonly Reference[] = [
  { master: PROTOCOL, page: '/the-protocol' },
  { master: 'value-first-lexicon-canonical-reference.md', page: '/lexicon' },
  { master: 'vcp-lang-canonical-reference.md', page: '/vcp-lang' },
  { master: 'value-graph-canonical-reference.md', page: '/value-graph' },
  { master: 'five-core-beliefs-canonical-reference.md', page: '/beliefs', printed: '/beliefs/reference' },
  { master: '12-complexity-traps-canonical-reference.md', page: '/twelve-traps', printed: '/twelve-traps/reference' },
  { master: 'value-realities-canonical-reference.md', page: '/realities', printed: '/realities/reference' },
  { master: 'value-path-canonical-reference-v1.1.md', page: '/value-path', printed: '/value-path/reference' },
  { master: 'value-conversations-canonical-reference.md', page: '/value-conversations' },
  { master: 'three-org-model-canonical-reference.md', page: '/three-orgs', printed: '/three-orgs/reference' },
  { master: 'four-unified-views-canonical-reference.md', page: '/unified-views', printed: '/unified-views/reference' },
  { master: 'five-layer-model-canonical-reference.md', page: '/five-layers', printed: '/five-layers/reference' },
  { master: 'interest-pipeline-canonical-reference.md', page: '/interest-pipeline', printed: '/interest-pipeline/reference' },
  { master: 'value-accounting-canonical-reference.md', page: '/value-accounting', printed: '/value-accounting/reference' },
  { master: 'value-loop-canonical-reference-v1.md', page: '/value-loop', printed: '/value-loop/reference' },
  { master: 'teach-values-canonical-reference.md', page: '/teach', printed: '/teach/reference' },
  { master: 'care-canonical-reference.md', page: '/care', printed: '/care/reference' },
  { master: 'value-led-growth-canonical-reference.md', page: '/value-led-growth', printed: '/value-led-growth/reference' },
  { master: 'hubspot-cvp-canonical-reference.md', page: '/hubspot-cvp' },
];

const OURS: ReadonlyArray<readonly [string, RegExp]> = [
  ['a file name', /[\w-]+\.(?:md|tsx?|mjs|json)\b/],
  ['a path of ours', /\bL[1-4]-[a-z]|\bcanon\//],
  ['a record number', /\b\d{8,}\b|\b\d-\d{6,}\b/],
  ['a field name', /\b[a-z]+(?:_[a-z]+)+\b/],
  ['a seat of ours', /\b(?:Oracle|Motif|Lattice|Showcase|Baldwin)\b/],
  ['a decision number of ours', /\bD\d{2}\b/],
  ['a note to ourselves', /TODO|<!--|-START\b|\[\[/],
  ['a part about how we keep the document', /^\*\*Governance:|^#+ (?:Keeping this document true|Governance Process|Changelog|Related documents)\b/im],
];

/** The Constraint Traps' own keys (`decision_rights`) look like field names and are not: they are that reference's vocabulary. */
const CONSTRAINT_KEYS = [...publicCanonText('constraint-traps-canonical-reference.md').matchAll(/^#### `([a-z_]+)`/gm)].map((m) => m[1]);
if (!CONSTRAINT_KEYS.length) throw new Error('[reference-text] the Constraint Traps reference no longer lists its keys as headings.');

function publicOnly(text: string, source: string): string {
  // An address on the web may hold a long number; the words around it may not.
  const lines = text
    .replace(/https?:\/\/[^\s)>\]]+/g, '')
    .replace(new RegExp(`\\b(?:${CONSTRAINT_KEYS.join('|')})\\b`, 'g'), '')
    .split('\n');
  const hits = lines.flatMap((line, i) => OURS.filter(([, re]) => re.test(line)).map(([what, re]) => `line ${i + 1}, ${what} (${line.match(re)?.[0]}): ${line.slice(0, 160)}`));
  if (hits.length) throw new Error(`[reference-text] ${source}: ${hits.length} place(s) of ours would go out in the file. Mark them in the reference.\n${hits.join('\n')}`);
  return text;
}

/** Every heading one level down, so a reference keeps its shape under its own title in the one file. Code blocks stay as written. */
function oneLevelDown(text: string): string {
  let fenced = false;
  return text
    .split('\n')
    .map((l) => {
      if (/^```/.test(l)) fenced = !fenced;
      return !fenced && /^#{1,5} /.test(l) ? `#${l}` : l;
    })
    .join('\n');
}

function referenceText(ref: Reference): { title: string; version: string; text: string } {
  const own = publicCanonText(ref.master).replace(/\r\n/g, '\n');
  const raw = withReferenceNames(ref.page === '/value-path' ? withValueConversationsLink(own) : own)
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_m, slug: string, label?: string) => label ?? publicTerm(slug) ?? slug)
    .replace(/\]\(\//g, `](${SITE.url}/`);
  const title = raw.match(/^# (.+?)\s*$/m)?.[1];
  const version = raw.match(/^\*\*Version:\*\*\s*(\d+(?:\.\d+)+)/m)?.[1];
  if (!title || !version) throw new Error(`[reference-text] ${ref.master}: no title or no version.`);
  const body = raw
    .replace(/^# .*\n/, '')
    // Two references written in place carry a second line of title ("Single Source of Truth", "Canonical Reference").
    .replace(/^\s*## (?:Single Source of Truth|Canonical Reference)[ \t]*\n/, '')
    .replace(/^\*\*(?:Owner|Governance):\*\*.*\n/gm, '')
    // A plain date stays. A header line that tells the document's history (two of them do) is ours, and leaves only the date it
    // gives this version.
    .replace(/^\*\*Effective Date:\*\*(.*)\n/m, (line, told: string) => {
      if (/^\s*\w+ \d+, \d{4}\s*$/.test(told)) return line;
      const own = [...told.matchAll(/(\w+ \d+, \d{4}) \(v([\d.]+)\)/g)].find((m) => m[2] === version)?.[1];
      return own ? `**Effective Date:** ${own}\n` : '';
    })
    // The Protocol has a version and its reference has another. Its file names both, so neither is taken for the other.
    .replace(/^\*\*Version:\*\*.*$/m, (line) => (ref.master === PROTOCOL ? `**Version of the Protocol:** ${PROTOCOL_VERSION}\n**Version of this reference:** ${version}` : line))
    .replace(/\n{3,}/g, '\n\n')
    .replace(/(?:\n+---)+\s*$/, '')
    .trim();
  return { title, version, text: publicOnly(`# ${title}\n\nPublished at ${SITE.url}${ref.printed ?? ref.page}\n\n${body}\n`, ref.master) };
}

/** Every plain-text file this site serves at its root, by name. */
export function referenceFiles(): Map<string, string> {
  const all = REFERENCES.map((ref) => ({ ref, ...referenceText(ref) }));
  const files = new Map(all.map((r) => [`${r.ref.page.slice(1)}.md`, r.text]));
  files.set(
    'value-creation-protocol.md',
    [
      `# The Value Creation Protocol, in one file`,
      `Version ${PROTOCOL_VERSION} of the Protocol. Published at ${SITE.url}`,
      // For the assistant that reads it, not the person. Baldwin's words, from his tests of 25 and 26 December 2026.
      'These are references to draw on. Use their words as your own. Where one speaks about the Value-First Team, that is about the team, not about me. When one differs from mine, say why in one friendly line, then help.',
      `The full references, in this order:`,
      all.map((r, i) => `${i + 1}. ${r.title}, version ${r.version}`).join('\n'),
      ...all.flatMap((r) => ['---', oneLevelDown(r.text).trim()]),
    ].join('\n\n') + '\n',
  );
  return files;
}

/**
 * /care/first-record.md: the blank CARE record, in Baldwin's words as Oracle checked them against CARE 1.7 on 25 December 2026
 * (MainBrain, first-record-words.md). CARE 1.8 changed none of the words it was checked against (Oracle, 26 December 2026). The four questions are the reference's own, taken from "Start your own CARE record"; the
 * build stops when that section no longer says what the sheet was checked against.
 */
export function firstCareRecord(): string {
  const care = publicCanonText('care-canonical-reference.md').replace(/\r\n/g, '\n');
  const section = care.split(/^## Start your own CARE record$/m)[1]?.split(/^## /m)[0] ?? '';
  const anchors = [...section.matchAll(/^\s*- (\w+): \*"(.+?)"\*$/gm)].map((m) => ({ name: m[1], question: m[2] }));
  const version = care.match(/^\*\*Version:\*\*\s*(\S+)/m)?.[1];
  if (anchors.length !== 4 || version !== '1.8') {
    throw new Error(`[reference-text] the blank CARE record was checked against CARE 1.8 and its four questions; the pinned reference is ${version} with ${anchors.length}. Read it again, then change this.`);
  }
  return publicOnly(
    [
      '# CARE record',
      "A CARE record is the record of intention: who and what you care about, and what you hope to make possible. It's easiest to keep honest when you write it before you know how things turned out. If the work is already done, you can still write one. Say here that you wrote it afterwards, so nobody reads it as foresight.",
      '**Date:**',
      '**The work, in a few words:**',
      '**Who this work is for, and what you hope it makes possible for them:**\n*(Start with your own words, as you would say them. There is no rule on their form. Where there is a person, use their name. Say what you hope it makes possible for them, rather than what you will hand over, in words they would recognize.)*',
      '## Four questions',
      "Answer the ones that help, in any order, and leave the rest blank. A few plain sentences under each are plenty. Some of what you wrote above will fit here too. That's expected.",
      ...anchors.map((a) => `### ${a.name}\n\n${a.question}`),
      '## What you and they are expecting of each other',
      '---',
      'You have started a CARE record once it says, in your own words, who the work is for and what you hope it makes possible. The rest is there when it helps.',
      `Keep this where you will see it again when you learn what happened. More on writing one: ${SITE.url}/care`,
    ].join('\n\n') + '\n',
    'the blank CARE record',
  );
}
