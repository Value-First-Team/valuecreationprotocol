/**
 * /sitemap — Human-readable sitemap. React port of src/pages/sitemap.astro.
 *
 * Served at the public path /sitemap (same URL as the Astro version). This is
 * app/sitemap/page.tsx — it does NOT collide with the machine-readable
 * app/sitemap.ts metadata route, which Next emits at /sitemap.xml. The two
 * coexist: /sitemap = this human page, /sitemap.xml = the generated XML.
 *
 * .sitemap-* styling lives in vcp-archetypes.css.
 */
import type { Metadata } from 'next';
import { SHARE_PICTURE, SITE, METHODOLOGY_PAGES, MANIFESTO_PAGES } from '@/lib/site';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { PACK_COUNTS } from '@/lib/language-of-value';
import { countWord, countWordCapital } from '@vf/brand/methodology';
import { HubArchetype } from '@/components/HubArchetype';
import { JsonLd } from '@/components/JsonLd';
import { LEXICON, VCP_LANG, VALUE_GRAPH } from '@/lib/stack-layers';

interface Route {
  href: string;
  title: string;
  summary: string;
  meta?: string;
}

const HOMEPAGE: Route[] = [
  {
    href: '/',
    title: 'Open Protocol Home',
    summary:
      'The protocol home. VCP sits atop MCP and HCP — the methodology layer of the AI-native stack.',
    meta: 'Root',
  },
];

const HUBS: Route[] = [
  { href: '/methodology', title: 'Methodology Canon', summary: `Index of the ${countWord(METHODOLOGY_PAGES.length)} canon pages — operating principles, frameworks, patterns, implementation.`, meta: `${METHODOLOGY_PAGES.length} canon pages` },
  { href: '/protocol-stack', title: 'The Protocol Stack', summary: 'How VCP sits atop MCP (capability) and HCP (human context) in the AI-native protocol stack.', meta: 'MCP · HCP · VCP' },
  { href: '/engagement', title: 'Engagement Pathways', summary: 'Four ways to take part — Read, Use, Correct, Get help.', meta: '4 pathways' },
];

const METHODOLOGY: Route[] = METHODOLOGY_PAGES.map((p, i) => ({
  href: p.href,
  title: p.name,
  summary: p.line,
  meta: `Chapter ${String(i + 1).padStart(2, '0')}`,
}));

const ENCODING: Route[] = [
  { href: '/encoding-stack', title: 'Encoding Stack — Overview', summary: 'The three-layer substrate that makes VCP machine-parseable: the Lexicon, VCP-Lang and the Value Graph.', meta: 'Overview' },
  { href: '/lexicon', title: 'Value-First Lexicon', summary: `Layer A. ${LEXICON.firstSentence}`, meta: 'Layer A' },
  { href: '/vcp-lang', title: 'VCP-Lang', summary: `Layer B. ${VCP_LANG.firstSentence}`, meta: 'Layer B' },
  { href: '/value-graph', title: 'Value Graph', summary: `Layer C. ${VALUE_GRAPH.firstSentence}`, meta: 'Layer C' },
];

const MANIFESTOS: Route[] = MANIFESTO_PAGES.map((m, i) => ({
  href: m.href,
  title: m.label,
  summary: m.summary,
  meta: `Manifesto ${String(i + 1).padStart(2, '0')}`,
}));

const REFERENCE: Route[] = [
  { href: '/the-protocol', title: 'What the Value Creation Protocol is', summary: PAGE_DESCRIPTIONS['/the-protocol'], meta: 'Definition and five claims' },
  { href: '/give-this-to-your-ai', title: 'Give this to your AI', summary: 'Load the Value Creation Protocol into your own assistant with one file, then ask it one question to check it worked.', meta: 'Files for your AI' },
  { href: '/language-of-value', title: 'The Language of Value', summary: `The installable firing pack — the reflex, ${PACK_COUNTS.swaps} swaps, and ${PACK_COUNTS.traps} traps as a paste-in artifact for any AI agent. Copy or download and drop into your assistant.`, meta: 'Installable pack' },
  { href: '/glossary', title: 'Glossary', summary: 'The canonical vocabulary in one place — every defined term used across the protocol home.', meta: 'Defined terms' },
];

const SITEMAP_SELF: Route[] = [
  { href: '/sitemap', title: 'Sitemap', summary: 'You are here. Human-readable wayfinding for the protocol home. Machine-readable companion at /sitemap.xml.', meta: 'You are here' },
];

interface Group {
  id: string;
  label: string;
  title: string;
  note: string;
  routes: Route[];
}

const GROUPS: Group[] = [
  { id: 'home', label: '§ 01 · Homepage', title: 'Homepage', note: 'The protocol home. One page — declarative, calm, no pitch.', routes: HOMEPAGE },
  { id: 'hubs', label: '§ 02 · Hubs', title: 'Hubs', note: 'Three wayfinding surfaces that index the canon. Pick the one that matches what you are trying to do.', routes: HUBS },
  { id: 'methodology', label: '§ 03 · Methodology canon', title: 'Methodology canon', note: `${countWordCapital(METHODOLOGY_PAGES.length)} canon pages — the operating principles, frameworks, patterns and implementation guidance the protocol encodes.`, routes: METHODOLOGY },
  { id: 'encoding', label: '§ 04 · Encoding stack', title: 'Encoding stack', note: 'The substrate that makes VCP machine-parseable. Three layers — the Lexicon, VCP-Lang and the Value Graph — plus a short overview.', routes: ENCODING },
  { id: 'manifestos', label: '§ 05 · Manifestos', title: 'Manifestos', note: `${countWordCapital(MANIFESTO_PAGES.length)} long-form arguments for why the protocol exists.`, routes: MANIFESTOS },
  { id: 'reference', label: '§ 06 · Reference', title: 'Reference', note: 'What the Protocol is, the protocol as files for your own AI, and the vocabulary as an installable pack and a defined-term glossary.', routes: REFERENCE },
  { id: 'sitemap', label: '§ 07 · This page', title: 'This page', note: 'The wayfinding-of-wayfinding. Machine-readable companion linked below.', routes: SITEMAP_SELF },
];

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'The main pages of valuecreationprotocol.com, grouped by archetype.',
  openGraph: { url: SITE.url + '/sitemap', images: [SHARE_PICTURE] },
  alternates: { canonical: SITE.url + '/sitemap' },
};

const allRoutes: Route[] = GROUPS.flatMap((g) => g.routes);
const collectionLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Sitemap — Value Creation Protocol',
  description: 'The main pages of valuecreationprotocol.com, grouped by archetype.',
  url: `${SITE.url}/sitemap`,
  isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url },
  hasPart: {
    '@type': 'ItemList',
    name: 'The main pages',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: allRoutes.length,
    itemListElement: allRoutes.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.title,
      url: `${SITE.url}${r.href}`,
    })),
  },
};

export default function SitemapHumanPage() {
  return (
    <>
      <JsonLd data={collectionLd} />
      <HubArchetype
        eyebrow="§ Sitemap · The main pages"
        title="The main pages, grouped."
        lead="Wayfinding for the protocol home. The main pages on valuecreationprotocol.com, grouped by archetype. The machine-readable companion lives at /sitemap.xml — this page is for humans."
      >
        <nav className="sitemap-toc" aria-label="Sitemap groups">
          <p className="sitemap-toc-label">Groups</p>
          <ul className="sitemap-toc-list">
            {GROUPS.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="sitemap-toc-link">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {GROUPS.map((group, gIdx) => (
          <section id={group.id} className="hub-group" aria-labelledby={`hub-group-${gIdx}`} key={group.id}>
            <p className="hub-group-label">{group.label}</p>
            <h2 className="hub-group-title" id={`hub-group-${gIdx}`}>
              {group.title}
            </h2>
            <p className="hub-group-note">{group.note}</p>

            <ul className="hub-grid">
              {group.routes.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="hub-card">
                    <p className="hub-card-eyebrow">{r.meta ?? 'Route'}</p>
                    <h3 className="hub-card-title">{r.title}</h3>
                    <p className="hub-card-body">{r.summary}</p>
                    <div className="hub-card-foot">
                      <span className="hub-card-meta sitemap-card-path">{r.href}</span>
                      <span aria-hidden="true" className="hub-card-arrow">
                        &rarr;
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <aside className="sitemap-xml">
          <p className="sitemap-xml-eyebrow">Machine-readable</p>
          <p className="sitemap-xml-body">
            Search engines read the XML sitemap at{' '}
            <a href="/sitemap.xml" target="_blank" rel="noopener" className="sitemap-xml-link">
              /sitemap.xml
            </a>{' '}
            — auto-generated at build time. This page is the human-readable companion.
          </p>
        </aside>
      </HubArchetype>
    </>
  );
}
