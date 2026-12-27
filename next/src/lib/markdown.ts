/**
 * Markdown rendering for staged canon documents (Next.js build-time / SSG).
 *
 * Sanity strategicDocument / encodingStackDoc records carry metadata (title,
 * version, status, effectiveDate) but not body content.
 *
 * Canon that has a master in the brain is NOT bundled any more: it reads the pinned
 * snapshot in @vf/value-path-core/canon-data, so it moves with a pin bump and has no
 * second copy to go stale (Lattice's contract ruling J9, 2026-11-04; the bundled four
 * views reference was still v1 when this landed). The files left under src/content/canon/
 * have no master and are read at build time with Node fs. marked renders GFM → HTML,
 * identical to the Astro version. Server Components only — never imported into a
 * 'use client' boundary.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { CANONICAL_FILES } from '@vf/value-path-core/canon-data';
import { VOCAB_FILES } from '@vf/value-path-core/vocab-data';
import { loadTermsFromFiles, inPublicDeck } from '@vf/value-path-core/vocab';

// GitHub-Flavored Markdown, soft line breaks preserved as paragraphs (not <br>).
marked.setOptions({ gfm: true, breaks: false });

const CONTENT_ROOT = join(process.cwd(), 'src', 'content');

function readContent(filename: string): string | undefined {
  try {
    return readFileSync(join(CONTENT_ROOT, 'canon', filename), 'utf8');
  } catch {
    return undefined;
  }
}

/**
 * Every HTML comment out of rendered canon. `marked` passes a comment through as raw HTML, so a note written
 * for the brain would ship in the page source: a TODO, and since 2026-11-22 the HubSpot address that a
 * framework's file carries once it is a copy of its HubSpot record (`<!-- generated-copy`, the Five Core
 * Beliefs first; @vf/value-path-core 0.33.9 keeps it in the snapshot whole, by design). Applied to the
 * rendered HTML, never the markdown: a comment shown inside a code span or block is escaped by `marked`
 * (`&lt;!--`) and stays as written. The shared reader (@vf/site-kit FrameworkReferenceBody, which /care,
 * /value-accounting and /value-loop use) already leaves every comment out; this is the same rule for the pages still
 * on this site's own path. `raw` is returned unchanged: it is read for fields, never rendered.
 */
function withoutComments(html: string): string {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

/**
 * Every block a public reader leaves out of canon, before it is rendered. A reference marks words whose subject is us
 * rather than its own subject between an ABOUT-US-START and an ABOUT-US-END marker, each a comment on its own line at the
 * left margin (the Value Graph reference first, 2026-12-04, written as CARE and Value Accounting write it). PAGE-ONLY
 * (words that stand beside something only the framework page draws) and HELD are written and left out the same way. The
 * comment rule above removes the two markers and leaves the words between them on the page, so this runs on the
 * markdown, first. Every document on this site's own path goes through it, so a marker in any later one is honoured
 * here without a second reader. An unclosed or stray marker stops the build: guessing where a team-only block ends
 * would either publish it or cut public text. The shared reader (@vf/site-kit FrameworkReferenceBody over @vf/brand)
 * applies the same rule to the references it carries; this site's path needs it because @vf/brand does not carry
 * the Value Graph's.
 */
const TEAM_ONLY_START = /^<!--\s*(?:ABOUT-US|PAGE-ONLY|HELD)-START\b.*-->\s*$/;
const TEAM_ONLY_END = /^<!--\s*(?:ABOUT-US|PAGE-ONLY|HELD)-END\s*-->\s*$/;
function withoutTeamOnly(raw: string, source: string): string {
  const kept: string[] = [];
  let open = -1;
  raw.split(/\r?\n/).forEach((line, i) => {
    if (TEAM_ONLY_START.test(line)) {
      if (open !== -1) throw new Error(`[markdown] ${source}: a START marker at line ${i + 1} inside the block opened at line ${open + 1}.`);
      open = i;
      return;
    }
    if (TEAM_ONLY_END.test(line)) {
      if (open === -1) throw new Error(`[markdown] ${source}: an END marker at line ${i + 1} with no block open.`);
      open = -1;
      return;
    }
    if (open === -1) kept.push(line);
  });
  if (open !== -1) throw new Error(`[markdown] ${source}: the block opened at line ${open + 1} is never closed.`);
  const out = kept.join('\n');
  // A block that sat between two rules leaves them touching, which draws as a double line: one rule stays. Only
  // when a block came out, so a document with none renders exactly as it did.
  return out === raw.split(/\r?\n/).join('\n') ? out : out.replace(/^---[ \t]*\n(?:[ \t]*\n)*(?=---[ \t]*$)/gm, '');
}

/**
 * Canon's wikilinks, `[[slug|label]]` or `[[slug]]`, as a reader sees them: a link to the term's page at its
 * canonical home when the term is in the public deck of the pinned snapshot, and its label as plain text when it is
 * not. The address is the one @vf/brand gives the references it renders on /care and /value-accounting.
 */
const TERM_HOME = 'https://valuefirstteam.com/language-of-value/';
let publicTerms: Map<string, string> | null = null;
export function publicTerm(slug: string): string | undefined {
  if (!publicTerms) {
    publicTerms = new Map(loadTermsFromFiles(VOCAB_FILES).filter(inPublicDeck).map((t) => [t.slug, t.term]));
  }
  return publicTerms.get(slug);
}
function withTermLinks(raw: string): string {
  return raw.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_m, slug: string, label?: string) => {
    const name = publicTerm(slug);
    const text = label ?? name ?? slug;
    return name ? `[${text}](${TERM_HOME}${slug})` : text;
  });
}

/**
 * A reference that names another by its FILE, as a reader sees it: a bracket holding only a file goes, a link to a file goes
 * to that reference's page here (or is plain words when it has none), and a file named inside a sentence becomes the
 * reference's own title. The file names are ours and open nothing in public (Oracle, step 6, 25 December 2026).
 */
const REFERENCE_PAGES: Record<string, string> = {
  'five-core-beliefs-canonical-reference.md': '/beliefs/reference',
  '12-complexity-traps-canonical-reference.md': '/twelve-traps/reference',
  'value-realities-canonical-reference.md': '/realities/reference',
  'value-path-canonical-reference-v1.1.md': '/value-path/reference',
  'value-conversations-canonical-reference.md': '/value-conversations',
  'three-org-model-canonical-reference.md': '/three-orgs/reference',
  'four-unified-views-canonical-reference.md': '/unified-views/reference',
  'five-layer-model-canonical-reference.md': '/five-layers/reference',
  'interest-pipeline-canonical-reference.md': '/interest-pipeline/reference',
  'teach-values-canonical-reference.md': '/teach/reference',
  'care-canonical-reference.md': '/care/reference',
  'value-accounting-canonical-reference.md': '/value-accounting/reference',
  'value-loop-canonical-reference-v1.md': '/value-loop/reference',
  'value-led-growth-canonical-reference.md': '/value-led-growth/reference',
};
const FILE = '`(?:[\\w.-]+/)*[\\w.-]+\\.md`';
export function withReferenceNames(raw: string): string {
  return raw
    .replace(new RegExp(` ?\\(${FILE}(?:, \\*[^)*]*\\*)?\\)`, 'g'), '')
    .replace(new RegExp(`, ${FILE}(?=\\.?\\))`, 'g'), '')
    .replace(new RegExp(`\\(${FILE}, `, 'g'), '(')
    .replace(/\[([^\]]+)\]\((?:[\w.-]+\/)*([\w.-]+\.md)\)/g, (_m, label: string, file: string) => (REFERENCE_PAGES[file] ? `[${label}](${REFERENCE_PAGES[file]})` : label))
    .replace(/`(?:canon\/canonical\/)?([\w.-]+\.md)`/g, (whole, file: string) => {
      const title = readSnapshot(file)?.match(/^# (.+?)\s*$/m)?.[1];
      return title ? `the ${title.replace(/^The /, '')} reference` : whole;
    });
}

/**
 * The Value Path's section on the Value Conversations, its first words linked to their page (Oracle, 26 December 2026): the
 * same words, on /value-path/reference as HTML and in /value-path.md as markdown. The build stops when the section no longer
 * opens with them.
 */
export function withValueConversationsLink(text: string): string {
  const opening = /(>|\n)The Value Conversations(?= are the conversations a business has with a person\b)/g;
  if ([...text.matchAll(opening)].length !== 1) throw new Error("[markdown] the Value Path's section on the Value Conversations no longer opens as it did; read it, then place its link.");
  return text.replace(opening, (_m, before: string) =>
    before === '>' ? '><a href="/value-conversations">The Value Conversations</a>' : `${before}[The Value Conversations](/value-conversations)`,
  );
}

/** The one rendering path for every document on this site's own route: team-only blocks out, file names and wikilinks
 *  resolved, marked, then every comment out. */
function renderMarkdown(raw: string, source: string): string {
  return withoutComments(marked.parse(withTermLinks(withReferenceNames(withoutTeamOnly(raw, source))), { async: false }) as string);
}

/** A canon master as a page may use it: the pinned copy, its team-only blocks and comments out, LF line ends. */
export function publicCanonText(master: string): string {
  const raw = readSnapshot(master);
  if (!raw) throw new Error(`[markdown] ${master} is not in the pinned canon snapshot.`);
  return withoutTeamOnly(raw, master).replace(/<!--[\s\S]*?-->/g, '');
}

/** One passage of a canon master as HTML, by the same path as the whole document. */
export function renderCanonPassage(markdown: string, source: string): string {
  return renderMarkdown(markdown, source);
}

/** The pinned snapshot's copy of a canon master, by its name under canon/canonical/. */
function readSnapshot(filename: string): string | undefined {
  return CANONICAL_FILES.find((f) => f.name === filename)?.text;
}

/** A staged page whose document has a canon master reads the snapshot, by the master's name. */
const STAGED_MASTERS: Record<string, string> = {
  'Value-Creation-Protocol-Positioning-Paper.md': 'value-creation-protocol-positioning-paper.md',
  'vcp-canonical-reference.md': 'vcp-canonical-reference.md',
};

/**
 * Read a staged canon markdown file and return rendered HTML.
 * filename is the basename (e.g. "beyond_leads_manifesto_v2.md").
 */
export function renderStagedMarkdown(filename: string): { html: string; raw: string } {
  const master = STAGED_MASTERS[filename];
  const raw = master ? readSnapshot(master) : readContent(filename);
  if (!raw) {
    console.error('[markdown] staged canon file not bundled:', filename);
    return { html: '<p><em>Source document unavailable.</em></p>', raw: '' };
  }
  const html = renderMarkdown(raw, filename);
  return { html, raw };
}

/**
 * A canon reference that is a copy of its HubSpot record, read from the pinned snapshot: its version and the day it
 * was last confirmed on a walk as fields, and its body with the title and the Owner, Version and Effective Date lines
 * left to the page's own header. Fails the build when the snapshot does not carry it or a field cannot be read; a
 * reference page never renders a stand-in.
 */
export function renderCanonReference(master: string): { html: string; version: string; confirmed: string } {
  const raw = readSnapshot(master);
  if (!raw) throw new Error(`[markdown] ${master} is not in the pinned canon snapshot.`);
  const version = raw.match(/^\*\*Version:\*\*\s*(.+?)\s*$/m)?.[1];
  const confirmed = raw.match(/^Last confirmed on a walk:\s*(\d{4}-\d{2}-\d{2})\b/m)?.[1];
  if (!version || !confirmed) throw new Error(`[markdown] ${master}: no Version line or no "Last confirmed on a walk" date.`);
  const body = raw
    .replace(/^# .*\r?\n/, '')
    .replace(/^\*\*(Owner|Version|Effective Date|Governance):\*\*.*\r?\n/gm, '');
  return { html: renderMarkdown(body, master), version, confirmed };
}

/**
 * A canon reference's opening as plain text, read from the same pinned copy `renderCanonReference` reads: the
 * paragraphs between its header lines and its first rule (`---`), with comments left out, a wikilink as its label
 * and bold as its words. For a page that names the framework in a card, a definition list or a link, where the
 * reference's own words belong and a link inside a link cannot. Fails the build when the opening is missing or still
 * carries markup this reader does not flatten; a page never prints a stand-in or a half-rendered sentence.
 */
export function canonReferenceOpening(master: string): { version: string; paragraphs: string[] } {
  const raw = readSnapshot(master);
  if (!raw) throw new Error(`[markdown] ${master} is not in the pinned canon snapshot.`);
  const version = raw.match(/^\*\*Version:\*\*\s*(.+?)\s*$/m)?.[1];
  if (!version) throw new Error(`[markdown] ${master}: no Version line.`);
  const body = raw
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^# .*\r?\n/, '')
    .replace(/^\*\*(Owner|Version|Effective Date):\*\*.*\r?\n/gm, '');
  const opening = body.split(/^---[ \t]*$/m)[0] ?? '';
  const paragraphs = opening
    .split(/\r?\n[ \t]*\r?\n/)
    .map((p) =>
      p
        .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1')
        .replace(/\[\[([a-z0-9-]+)\]\]/g, (_m, slug: string) => publicTerm(slug) ?? slug)
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter(Boolean);
  if (paragraphs.length === 0) throw new Error(`[markdown] ${master}: no opening before its first rule.`);
  const left = paragraphs.find((p) => /[[\]<>*`#_]/.test(p));
  if (left) throw new Error(`[markdown] ${master}: the opening still carries markup after flattening: "${left}".`);
  return { version, paragraphs };
}

/**
 * HubSpot as a Customer Value Platform, from "Purpose" on. Its reference is written in place, so its header holds two dates;
 * its team-only parts carry marks (Oracle, 25 December 2026) and go like any other. The build stops when a mark is missing
 * and one of the parts about how we keep the document would print.
 */
export function renderHubspotCvpReference(): { html: string; version: string; effective: string } {
  const master = 'hubspot-cvp-canonical-reference.md';
  const raw = publicCanonText(master);
  const version = raw.match(/^\*\*Version:\*\*\s*(\d+(?:\.\d+)+)/m)?.[1];
  const dates = raw.match(/^\*\*Effective Date:\*\*\s*(\w+ \d+, \d{4}).*·\s*(\w+ \d+, \d{4}) \(v([\d.]+)\)\s*$/m);
  const start = raw.search(/^## Purpose\s*$/m);
  if (!version || !dates || dates[3] !== version || start < 0) throw new Error(`[markdown] ${master}: its header is not the one this page knows; read it before printing it.`);
  const ours = raw.match(/^## (Governance Process|Changelog|Related Documents)\s*$/m);
  if (ours) throw new Error(`[markdown] ${master}: "${ours[1]}" is about how we keep the document and carries no mark.`);
  const day = (d: string) => new Date(`${d} UTC`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return { html: renderMarkdown(raw.slice(start).replace(/\n---\s*$/, '\n'), master), version, effective: `${day(dates[1])} · updated ${day(dates[2])}` };
}

/**
 * Strip the first H1 from rendered HTML — many canon docs start with their own
 * H1, but the page layout already renders the title.
 */
export function stripFirstH1(html: string): string {
  return html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/, '');
}

/**
 * The positioning paper as a reader sees it: from its first section on. The reference opens with a title and three notes
 * to the team (Purpose, Audience, Usage) that stay in the reference; the page prints its own title. The build stops if
 * the opening is no longer those notes, so a cut never takes a paragraph of the paper with it.
 */
export function renderPositioningPaper(): string {
  const master = STAGED_MASTERS[STAGED_FILES.positioning];
  const raw = readSnapshot(master);
  const start = raw?.search(/^## /m) ?? -1;
  if (!raw || start < 0) throw new Error(`[markdown] ${master}: no paper, or no first section.`);
  const notes = raw
    .slice(0, start)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && l !== '---');
  const known = [/^# /, /^\*A Positioning Paper\*$/, /^\*\*Purpose:\*\*/, /^\*\*Audience:\*\*/, /^\*\*Usage:\*\*/];
  const other = notes.find((l) => !known.some((k) => k.test(l)));
  if (other) throw new Error(`[markdown] ${master}: the opening holds a line this page does not know: "${other.slice(0, 80)}".`);
  return renderMarkdown(raw.slice(start), master);
}

/** Map of well-known canon docs → staged filename. */
export const STAGED_FILES = {
  vcpCanonicalReference: 'vcp-canonical-reference.md',
  lexicon: 'value-first-lexicon-canonical-reference.md',
  vcpLang: 'vcp-lang-canonical-reference.md',
  valueConversations: 'value-conversations-canonical-reference.md',
  valueGraph: 'value-graph-canonical-reference.md',
  valueGraphMayKept: 'value-graph-may-2026-kept.md',
  valueLedGrowthReference: 'value-led-growth-canonical-reference.md',
  beyondLeads: 'beyond_leads_manifesto_v2.md',
  valueLedGrowth: 'value-led-growth-manifesto.md',
  positioning: 'Value-Creation-Protocol-Positioning-Paper.md',
} as const;
