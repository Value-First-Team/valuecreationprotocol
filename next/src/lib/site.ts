/**
 * Site-wide constants for valuecreationprotocol.com
 *
 * The protocol home. A peer to modelcontextprotocol.io and the Human Context Protocol.
 * Reads as calm, technical, direct. Not a sales surface.
 */
import { canonPageSource, type CanonPageSource, type MethodologyFrameworkKey } from '@vf/brand/methodology';
import { canonLine, canonPhrase } from '@/lib/canon-line';

export const SITE = {
  name: 'Value Creation Protocol',
  shortName: 'VCP',
  url: 'https://valuecreationprotocol.com',
  description:
    'Where the Value Creation Protocol is published, whole and current, for people to read and cite and their AI to load, without hiring us.',
  implementer: {
    name: 'Value-First Team',
    url: 'https://valuefirstteam.com',
    note: 'Canonical implementing firm and originator of the protocol.',
  },
  github: 'https://github.com/chris-carolan/valuecreationprotocol',
} as const;

/**
 * The site's share picture: the home page's, /privacy's, /terms's, and any page's without one of its own. Motif's, from
 * @vf/brand (og-sources/vcp-share.SOURCE.txt). A new picture takes a new file name, because some apps keep an old one by its
 * address.
 */
export const SHARE_PICTURE = {
  url: '/og/vcp-share.png',
  width: 1200,
  height: 630,
  alt: 'The Value Creation Protocol sits atop MCP and HCP: VCP for methodology, HCP for human context, MCP for capability.',
};

/**
 * The protocol's own version, as the banner, the home page (on a phone, where the banner is hidden),
 * /protocol-stack and /terms state it. Ruled 2026-12-07 (MainBrain log.md
 * 2026-12-07T19:30Z): the version says the protocol's claims and reference are stable, and each encoding layer shows
 * its own version on its own page. The banner's words are the kit's (CONSTELLATION_PRESETS['vcp'] in @vf/site-kit);
 * lib/shell-config.ts stops the build when they name another version.
 */
export const PROTOCOL_VERSION = '1.0';

/**
 * Peer protocols in the AI-native stack.
 */
export const PROTOCOL_PEERS = {
  mcp: {
    name: 'Model Context Protocol',
    short: 'MCP',
    url: 'https://modelcontextprotocol.io',
    role: 'capability',
  },
  // The specification itself. humancontextprotocol.com is a company's product and names neither the specification nor its
  // editors (Oracle, 26 December 2026).
  hcp: {
    name: 'Human Context Protocol',
    short: 'HCP',
    url: 'https://github.com/loyalagents/hcp-spec',
    role: 'human context',
  },
} as const;

/**
 * Methodology sub-pages — drawn on the /methodology hub, each as its painted card, and listed in the
 * /sitemap Methodology group. ONE LIST: the hub reads its groups, its cards, its counts and its structured
 * data from it, so no page can be listed on the site and missing from the hub (the hub asserts this at build).
 *
 * Each entry is a `CanonPageSource` (@vf/brand): the page's name, one canon line, the Language of Value term
 * whose painting is its card's picture, the count of its set where it has one, its route, and `group`, the hub
 * group it is filed under (that group's own title on /methodology).
 *
 * EVERY LINE IS CANON'S OWN WORDS, and none is written here.
 *
 * - The eight frameworks @vf/brand carries come whole from `canonPageSource(key, { href, group })`: canon's name
 *   for the family (TEACH's is "TEACH Values"), the definition sentence canon opens it with (for the Twelve
 *   Traps, whose reference opens with no definition of the twelve together, the one sentence it writes about
 *   them together), the painting's term, and the count of canon's own list under canon's noun ("5 value pairs").
 *   The hub, the family's own page and every later reader take one copy, so they move together on a pin bump.
 * - A page @vf/brand does not carry builds the same shape here: its name, one line of its canon reference quoted
 *   verbatim through `canonLine(file, line, text)`, which stops the build when the pinned snapshot no longer
 *   carries that line there (lib/canon-line.ts), and the term whose vocabulary file names its subject. None of them
 *   carries a set (the Value Loop became a family in builds 5 and 6, @vf/brand 0.180.0).
 */
export type MethodologyPage = CanonPageSource & { readonly group: string };

const family = (key: MethodologyFrameworkKey, href: string, group: string): MethodologyPage => ({
  ...canonPageSource(key, { href, group }),
  group,
});

export const METHODOLOGY_PAGES: readonly MethodologyPage[] = [
  family('core-beliefs', '/beliefs', 'Operating principles'),
  family('complexity-traps', '/twelve-traps', 'Operating principles'),
  family('value-path', '/value-path', 'Frameworks'),
  // One reference printed whole on one page (Chris, 26 December 2026). Not a family: no cards of its own, and no count.
  {
    key: 'value-conversations',
    name: 'Value Conversations',
    href: '/value-conversations',
    group: 'Frameworks',
    term: 'value-conversations',
    line: canonPhrase(
      'value-conversations-canonical-reference.md',
      22,
      'The Value Conversations are the conversations a business has with a person across the whole Value Path.',
    ),
  },
  family('three-org-model', '/three-orgs', 'Frameworks'),
  family('unified-views', '/unified-views', 'Frameworks'),
  family('five-layer-model', '/five-layers', 'Frameworks'),
  // Families nine and ten (builds 5 and 6; @vf/brand 0.180.0): the Interest Pipeline joins the Frameworks after the
  // Five-Layer Model, and the Value Loop's host entry becomes a family (its line is the same canon line 21, now from
  // @vf/brand, and its count the brand's own four stages).
  family('interest-pipeline', '/interest-pipeline', 'Frameworks'),
  // Family eleven (build 7; @vf/brand 0.181.0): Value Accounting joins the Frameworks after the Interest Pipeline.
  family('value-accounting', '/value-accounting', 'Frameworks'),
  family('value-loop', '/value-loop', 'Patterns'),
  family('teach-values', '/teach', 'Patterns'),
  // Family twelve (build 8; @vf/brand 0.182.0): canon calls CARE "a practice", so it joins the Patterns.
  family('care', '/care', 'Patterns'),
  family('value-realities', '/realities', 'Patterns'),
  {
    key: 'value-led-growth',
    name: 'Value-Led Growth',
    href: '/value-led-growth',
    group: 'Frameworks',
    term: 'value-led-growth',
    line: canonLine(
      'value-led-growth-canonical-reference.md',
      31,
      'Value-Led Growth is an organizational philosophy that answers a fundamentally different question than traditional growth models.',
    ),
  },
  {
    key: 'hubspot-cvp',
    name: 'HubSpot as CVP',
    href: '/hubspot-cvp',
    group: 'Implementation',
    // canon's CVP definition, so the card wears the CVP painting.
    term: 'cvp',
    line: canonLine(
      'hubspot-cvp-canonical-reference.md',
      29,
      'A Customer Value Platform (CVP) is a unified business system that enables organizations to recognize, create, deliver, and multiply customer value across all functions—replacing fragmented tool stacks with coherent operational capability.',
    ),
  },
  {
    key: 'cvp-vs-vcp',
    name: 'CVP vs VCP',
    href: '/cvp-vs-vcp',
    group: 'Implementation',
    // A page about two things: VCP's painting on the front, CVP's on the back.
    term: 'value-creation-protocol',
    backTerm: 'cvp',
    // vcp-canonical-reference.md, "Disambiguation: VCP vs. CVP", its closing line.
    line: canonLine(
      'vcp-canonical-reference.md',
      143,
      'VCP is what is declared. CVP is what it runs on. They are not synonyms, alternates, or competing names.',
    ),
  },
];

/**
 * Manifestos sub-pages.
 */
export const MANIFESTO_PAGES: Array<{ label: string; href: string; summary: string }> = [
  {
    label: 'Beyond "Leads"',
    href: '/manifestos/beyond-leads',
    summary: 'A manifesto for humanized, collaborative growth.',
  },
  {
    label: 'Value-Led Growth',
    href: '/manifestos/value-led-growth',
    summary: 'A manifesto for organizational transformation in the AI era.',
  },
  {
    label: 'A Positioning Paper',
    href: '/positioning',
    summary: 'Where VCP sits in the protocol stack.',
  },
];

/** The files made for a reader's own assistant, as /llms.txt lists them; every framework also has one at its address with `.md`. */
export const FILE_LIST: ReadonlyArray<{ name: string; href: string }> = [
  { name: 'The whole Protocol, in one file', href: '/value-creation-protocol.md' },
  { name: 'The Language of Value rules', href: '/language-of-value.md' },
  { name: 'Value Creation Protocol', href: '/the-protocol.md' },
  { name: 'Lexicon', href: '/lexicon.md' },
  { name: 'VCP-Lang', href: '/vcp-lang.md' },
  { name: 'Value Graph', href: '/value-graph.md' },
  ...METHODOLOGY_PAGES.filter((p) => p.key !== 'cvp-vs-vcp').map((p) => ({ name: p.name, href: `${p.href}.md` })),
  { name: 'A blank CARE record', href: '/care/first-record.md' },
  { name: 'A blank first entry for a book of value', href: '/value-accounting/first-entry.csv' },
];

/**
 * Encoding-stack canon pages — the three-layer machine-parseable substrate
 * plus its overview. Mirrors the /sitemap ENCODING group. Kept here so the
 * homepage's encoding door counts its spec pages from one source.
 */
export const ENCODING_PAGES: Array<{ label: string; href: string; summary: string }> = [
  {
    label: 'Encoding Stack — Overview',
    href: '/encoding-stack',
    summary: 'The three-layer substrate that makes VCP machine-parseable.',
  },
  {
    label: 'Value-First Lexicon',
    href: '/lexicon',
    summary: 'Layer A.',
  },
  {
    label: 'VCP-Lang',
    href: '/vcp-lang',
    summary: 'Layer B.',
  },
  {
    label: 'Value Graph',
    href: '/value-graph',
    summary: 'Layer C.',
  },
];

/**
 * Mutual cross-citations — vcp.com canon page → valuefirstteam.com peer.
 *
 * Source of truth for cross-citation routing. Used by both the CrossCitation
 * component (linked aside) and the Implementers component (one-line attribution).
 *
 * Peer slugs verified live on valuefirstteam.com as of 2026-05-12. Pages with
 * `peerSlug: null` are intentionally peerless — either vcp.com-only canon
 * (lexicon, vcp-lang, value-graph, encoding-stack, positioning, manifestos),
 * hub pages (methodology, manifestos, protocol-stack), or pages whose peer
 * has not yet shipped on valuefirstteam.com (flagged below).
 */
export type CrossCitationEntry = {
  /** Path on valuefirstteam.com (e.g. "/value-path"), or null if no peer exists. */
  peerSlug: string | null;
  /** Display label for the peer link. */
  peerLabel?: string;
  /** Optional note explaining peer status — surfaces in report-back, not in UI. */
  note?: string;
};

export const CROSS_CITATIONS: Record<string, CrossCitationEntry> = {
  // Verified-live peers on valuefirstteam.com (top-level canonical slugs per FR-15).
  '/value-path': {
    peerSlug: '/value-path',
    peerLabel: 'Value Path at valuefirstteam.com',
  },
  // 2026-09-05: the firm site now serves this framework at the SAME path this
  // one does. It used to answer only at /traps, which is now a 308 to
  // /twelve-traps — so the citation pointed a reader through a redirect for no
  // reason. Both ends read the constellation's one route table now.
  '/twelve-traps': {
    peerSlug: '/twelve-traps',
    peerLabel: 'The 12 Complexity Traps at valuefirstteam.com',
  },
  '/unified-views': {
    peerSlug: '/unified-views',
    peerLabel: 'Four Unified Views at valuefirstteam.com',
  },
  '/realities': {
    peerSlug: '/realities',
    peerLabel: 'Value Realities at valuefirstteam.com',
  },
  // 2026-09-05: the firm site now hosts the Five-Layer Model too, at the same
  // path. It was peerless here because /five-layers did not exist there; it
  // answers 200 now, and the build-time probe below is what proves it on every
  // build rather than this comment.
  '/five-layers': {
    peerSlug: '/five-layers',
    peerLabel: 'The Five-Layer Model at valuefirstteam.com',
  },
  '/cvp-vs-vcp': {
    peerSlug: '/cvp',
    peerLabel: 'Customer Value Platform at valuefirstteam.com',
  },
  '/hubspot-cvp': {
    peerSlug: '/engage/the-build/cvp',
    peerLabel: 'HubSpot CVP at valuefirstteam.com',
  },
  // valuefirstteam.com has no page on the Value Loop but its word page, which is moving to this site. The old address
  // forwards to /who-its-for, which answers 200, so the build-time probe passed it: a peer is a page about the same
  // thing, not only one that answers.
  '/value-loop': { peerSlug: null, note: 'no page of its own at valuefirstteam.com' },
  '/teach': {
    peerSlug: '/about',
    peerLabel: 'TEACH section on About at valuefirstteam.com',
  },

  // Re-enabled 2026-05-14: firm-side pages shipped.
  '/beliefs': {
    peerSlug: '/beliefs',
    peerLabel: 'Five Core Beliefs at valuefirstteam.com',
  },
  '/three-orgs': {
    peerSlug: '/three-orgs',
    peerLabel: 'Three-Org Model at valuefirstteam.com',
  },
  '/value-led-growth': {
    peerSlug: '/value-led-growth',
    peerLabel: 'Value-Led Growth at valuefirstteam.com',
  },

  // vcp.com-only canon — no peer expected.
  '/value-conversations': { peerSlug: null, note: 'vcp.com-only canon' },
  '/lexicon': { peerSlug: null, note: 'vcp.com-only canon (encoding stack)' },
  '/vcp-lang': { peerSlug: null, note: 'vcp.com-only canon (encoding stack)' },
  '/value-graph': { peerSlug: null, note: 'vcp.com-only canon (encoding stack)' },
  '/encoding-stack': { peerSlug: null, note: 'vcp.com-only canon' },
  '/positioning': { peerSlug: null, note: 'vcp.com-only canon (protocol positioning)' },
  '/manifestos/beyond-leads': { peerSlug: null, note: 'vcp.com-only canon (manifesto)' },
  '/manifestos/value-led-growth': { peerSlug: null, note: 'vcp.com-only canon (manifesto)' },

  // Hub / glossary — no per-page peer cross-citation.
  '/glossary': { peerSlug: null, note: 'glossary — footer attribution sufficient' },
  '/methodology': { peerSlug: null, note: 'hub page — footer attribution sufficient' },
  '/protocol-stack': { peerSlug: null, note: 'hub page — footer attribution sufficient' },
  '/engagement': { peerSlug: null, note: 'engagement page — implementer framing inline' },
};

/**
 * Lookup helper for CrossCitation + Implementers components.
 * Returns null if the path has no canonical entry (defensive).
 */
/**
 * Whether a peer page actually answers. Read once per URL per build (this site is
 * a static export, so "per build" is the whole life of the page). A peer that
 * cannot be reached in time counts as not live — a "See also" that may be dead is
 * worse than none. Verified need: valuefirstteam.com/beliefs returned 404 on the
 * 2026-09-04 walk while the table said it was a live peer.
 */
const peerLiveness = new Map<string, Promise<boolean>>();
export function peerIsLive(url: string): Promise<boolean> {
  let p = peerLiveness.get(url);
  if (!p) {
    p = (async () => {
      const probe = async (method: 'HEAD' | 'GET') => {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 6000);
        try {
          const res = await fetch(url, { method, redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'vcp-cross-citation-probe' } });
          return res.status;
        } catch {
          return 0;
        } finally {
          clearTimeout(t);
        }
      };
      let status = await probe('HEAD');
      if (status === 405 || status === 403) status = await probe('GET');
      return status >= 200 && status < 300;
    })();
    peerLiveness.set(url, p);
  }
  return p;
}

export function getCrossCitation(path: string): CrossCitationEntry | null {
  return CROSS_CITATIONS[path] ?? null;
}
