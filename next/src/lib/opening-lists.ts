/**
 * THE LIST EACH FRAMEWORK PAGE OPENS WITH (Oracle's step4-opening-list files, 25 December 2026). Server only (build time).
 *
 * Every name, line, version and date is read out of the framework's reference in the pinned canon snapshot; none is typed.
 * The wording a reader sees that is not the reference's is the two column labels ("Its Value Reality", "Counters") and "The"
 * before a trap's name, which the traps' own reference asks for.
 *
 * LOUD ON PURPOSE. A reference that no longer holds its list in this shape, or holds a different number of items, stops the
 * build and says which. TEACH is not here: its page already opens on this list, on its Quick Reference Card.
 */
import type { FrameworkKey } from '@vf/brand';
import { publicCanonText } from '@/lib/markdown';

export interface OpeningItem {
  /** A label before the name ("Layer 1"). */
  mark?: string;
  name: string;
  line: string;
  /** A second, shorter line ("Counters The AI Replacement Trap"). */
  note?: string;
}
export interface OpeningGroup {
  title?: string;
  intro?: string;
  /** Set apart from an ordered list's path, so its items carry no number. */
  apart?: true;
  items: OpeningItem[];
}
export interface OpeningList {
  version: string;
  effective: string;
  /** Drawn with numbers: only where the reference itself puts the items in order. */
  ordered: boolean;
  groups: OpeningGroup[];
  /** One line of the reference's that stands under the list. */
  closing?: string;
}

type Read = { file: string; count: number; read: (t: Reader) => Omit<OpeningList, 'version' | 'effective' | 'ordered'>; ordered?: true };

const flat = (s: string) => s.replace(/\*\*|\*(?=\S)|(?<=\S)\*/g, '').replace(/\s+/g, ' ').trim();

/** A reference, read part by part: what it does not hold stops the build. lib/the-protocol.ts reads with it too. */
export class Reader {
  constructor(readonly file: string, readonly text: string) {}
  fail(what: string): never {
    throw new Error(`[opening-lists] ${this.file} does not hold ${what}. Read the reference, never fill it in.`);
  }
  one(re: RegExp, what: string): RegExpMatchArray {
    return this.text.match(re) ?? this.fail(what);
  }
  all(re: RegExp): RegExpMatchArray[] {
    return [...this.text.matchAll(re)];
  }
  /** The body under a heading, up to the next heading of the same level or higher. */
  under(heading: RegExp): Reader {
    const lines = this.text.split('\n');
    const at = lines.findIndex((l) => /^#+ /.test(l) && heading.test(l));
    if (at < 0) this.fail(`the heading ${heading}`);
    const level = lines[at].match(/^#+/)![0].length;
    const end = lines.findIndex((l, i) => i > at && (l.match(/^(#+) /)?.[1].length ?? 99) <= level);
    return new Reader(this.file, lines.slice(at + 1, end < 0 ? undefined : end).join('\n'));
  }
  /** Words the reference must still carry, as they are printed. */
  words(s: string): string {
    if (!this.text.replace(/\s+/g, ' ').includes(s)) this.fail(`the words "${s}"`);
    return s;
  }
}

const CARD = /Quick Reference Card/;
/** `├── Name → line` rows of a Quick Reference Card. */
const cardRows = (t: Reader) => t.all(/^[├└]── (.+?)\s*→\s*(.+?)\s*$/gm).map((m) => ({ name: m[1], line: m[2] }));

const LISTS: Partial<Record<FrameworkKey, Read>> = {
  'core-beliefs': {
    file: 'five-core-beliefs-canonical-reference.md',
    count: 5,
    read: (t) => ({
      groups: [{ items: new Reader(t.file, t.text.split(/^---$/m)[0]).all(/^\d+\. \*\*(.+?)\*\* — (.+)$/gm).map((m) => ({ name: m[1], line: flat(m[2]) })) }],
    }),
  },
  'complexity-traps': {
    file: '12-complexity-traps-canonical-reference.md',
    count: 12,
    read: (t) => {
      const body = t.under(/Official Definitions/);
      return {
        groups: ['Foundational Traps', 'Core Framework Traps'].map((title) => {
          const g = body.under(new RegExp(`^### ${title}$`));
          return {
            title,
            intro: flat(g.one(/^(?!\|)(\S.+)$/m, `the line that opens ${title}`)[1]),
            items: g.all(/^\| \*\*(.+? Trap)\*\* \| (.+?) \| (.+?) \|$/gm).map((m) => ({ name: `The ${m[1]}`, line: flat(m[2]), note: `Its Value Reality: ${m[3]}` })),
          };
        }),
      };
    },
  },
  'value-realities': {
    file: 'value-realities-canonical-reference.md',
    count: 14,
    read: (t) => ({
      groups: [
        {
          items: t.all(/^### \d+\. (Value-First .+)$/gm).map((m) => {
            const own = t.under(new RegExp(`^${m[0].replace(/[.]/g, '\\.')}$`));
            const counters = own.text.match(/^\*\*Counters:\*\* (.+? Trap)\s*$/m)?.[1];
            return {
              name: m[1],
              line: flat(own.one(/^\*\*Core Principle:\*\* (.+)$/m, `the core principle of ${m[1]}`)[1]),
              note: counters ? `Counters The ${counters}` : own.one(/^\*\*(No Trap Pairing)\*\*/m, `what ${m[1]} counters`)[1],
            };
          }),
        },
      ],
    }),
  },
  'value-path': {
    file: 'value-path-canonical-reference-v1.1.md',
    count: 8,
    ordered: true,
    read: (t) => {
      const rows = cardRows(t.under(CARD));
      return {
        groups: [
          { title: 'Path TO Value', items: rows.slice(0, 4) },
          { title: 'Path OF Value', items: rows.slice(4) },
        ],
        closing: t.words('The shift from TO to OF occurs at the moment of purchase or commitment.'),
      };
    },
  },
  'five-layer-model': {
    file: 'five-layer-model-canonical-reference.md',
    count: 5,
    read: (t) => ({
      groups: [{ items: t.under(/Official Definitions/).all(/^\| \*\*L(\d)\*\* \| \*\*(.+?)\*\*.*? \| (.+?) \|$/gm).map((m) => ({ mark: `Layer ${m[1]}`, name: m[2], line: flat(m[3]) })) }],
    }),
  },
  'three-org-model': {
    file: 'three-org-model-canonical-reference.md',
    count: 3,
    read: (t) => ({ groups: [{ items: cardRows(t.under(CARD)) }], closing: t.words('Three peers, not a hierarchy or a sequence.') }),
  },
  'unified-views': {
    file: 'four-unified-views-canonical-reference.md',
    count: 4,
    read: (t) => ({ groups: [{ items: t.all(/^### \d\. (Unified .+ View)\n+\*\*One-Line Definition:\*\* (.+)$/gm).map((m) => ({ name: m[1], line: flat(m[2]) })) }] }),
  },
  care: {
    file: 'care-canonical-reference.md',
    count: 4,
    read: (t) => {
      // The card sets the four as peers, two by two: each block of lines holds two anchors, side by side.
      const card = t.under(CARD).one(/THE FOUR ANCHORS[^\n]*\n\n([\s\S]+?)\n\nTWO RECORDS/, 'the four anchors on its card')[1];
      const items = card.split(/\n\s*\n/).flatMap((block) => {
        const lines = block.split('\n');
        const at = lines[0].search(/(?<=\S\s{2,})\S/);
        if (at < 0) t.fail('two anchors side by side on its card');
        return [lines.map((l) => l.slice(0, at)), lines.map((l) => l.slice(at))].map((side) => {
          const cells = side.map((c) => c.trim()).filter(Boolean);
          return { name: cells[0], line: cells.slice(1, -1).join(' '), note: cells[cells.length - 1] };
        });
      });
      return { groups: [{ items }], closing: `${t.words('peers: they overlap, and there is no set order').replace(/^p/, 'P')}.` };
    },
  },
  'value-accounting': {
    file: 'value-accounting-canonical-reference.md',
    count: 5,
    ordered: true,
    read: (t) => ({
      groups: [{ items: t.all(/^### \d\. (\w+)\n+\*\*Line:\*\* (.+)$/gm).map((m) => ({ name: m[1], line: flat(m[2]) })) }],
      closing: `The five stages are ${t.words('outcome-states, never targets')}.`,
    }),
  },
  'value-loop': {
    file: 'value-loop-canonical-reference-v1.md',
    count: 4,
    read: (t) => ({
      groups: [
        {
          items: cardRows(t.under(CARD)).map(({ name, line }) => {
            const m = line.match(/^(With .+) \((.+)\)$/) ?? t.fail(`whom ${name} is with, and its line`);
            return { name, line: m[2], note: m[1] };
          }),
        },
      ],
      closing: t.words('Signals + Conversations + Relationships = Value'),
    }),
  },
  'interest-pipeline': {
    file: 'interest-pipeline-canonical-reference.md',
    count: 6,
    ordered: true,
    // Five numbered stages on the path, then No Fit set apart with no number (version 1.7, Chris, 26 December 2026).
    read: (t) => {
      const stages = t.under(/Official Definitions/);
      const stage = ([, name, text]: RegExpMatchArray): OpeningItem => ({
        name,
        line: flat(text.split(/(?<=\.)\s/)[0]),
        note: (text.match(/(Value phase: \w+)\./) ?? text.match(/(No value phase \([^)]+\))\./) ?? t.fail(`the value phase of ${name}`))[1],
      });
      return {
        groups: [
          { items: stages.all(/^### \d\. (.+)\n+(.+)$/gm).map(stage) },
          { title: t.words('Set apart'), apart: true, items: [stage(stages.one(/^### (No Fit)\n+(.+)$/m, 'No Fit with no number'))] },
        ],
      };
    },
  },
};

/** The version and date a reference carries in its header, as every framework page prints them. */
export function referenceDate(file: string): { version: string; effective: string } {
  const t = new Reader(file, publicCanonText(file).replace(/\r\n/g, '\n'));
  return {
    version: t.one(/^\*\*Version:\*\*\s*(\d+(?:\.\d+)+)\s*$/m, 'a version')[1],
    effective: t.one(/^\*\*Effective Date:\*\*\s*(\w+ \d+, \d{4})\s*$/m, 'an effective date')[1],
  };
}

const TEACH = 'teach-values-canonical-reference.md';

/** What TEACH is, in canon's own opening sentences. Its page opens on a card, so these stand above it. */
export const teachOpening = (): string =>
  new Reader(TEACH, publicCanonText(TEACH)).words(
    'The TEACH Values are five pairs, both halves held at once. They are operating posture: how anyone, human or AI, shows up while doing Value-First work. They are not the methodology (what we do) and not the philosophy (what we believe).',
  );

/** The opening list of a framework; `groups` is empty for TEACH, whose stage already draws it, and its closing line stays. */
export function openingList(framework: FrameworkKey): OpeningList {
  if (framework === 'teach-values') {
    const words = new Reader(TEACH, publicCanonText(TEACH)).words('Each pair held in productive tension, not hierarchy');
    return { ...referenceDate(TEACH), ordered: false, groups: [], closing: `${words}.` };
  }
  const spec = LISTS[framework];
  if (!spec) throw new Error(`[opening-lists] no opening list for "${framework}".`);
  const t = new Reader(spec.file, publicCanonText(spec.file).replace(/\r\n/g, '\n'));
  const list = spec.read(t);
  const items = list.groups.flatMap((g) => g.items);
  if (items.length !== spec.count) t.fail(`${spec.count} items for its opening list (read ${items.length})`);
  const bad = items.find((i) => !i.name || !i.line || /[[\]*`|<>]/.test(`${i.name}${i.line}${i.note ?? ''}`));
  if (bad) t.fail(`plain words for "${bad.name}" (read "${bad.line}")`);
  // Three references write their lines after a dash, without a capital; on its own row a line takes one (Oracle, step 4, rule 4).
  for (const i of items) i.line = i.line[0].toUpperCase() + i.line.slice(1);
  return { ...referenceDate(spec.file), ordered: spec.ordered ?? false, ...list };
}
