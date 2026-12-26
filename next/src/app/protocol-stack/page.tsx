/**
 * /protocol-stack — Wayfinding hub for the three-protocol comparison. React
 * port of src/pages/protocol-stack.astro.
 */
// hand-roll-exempt: a hub page in this site's own HubArchetype shell. The three protocol cards and the figure are
// the markup vcp-archetypes.css dresses (.hub-grid/.hub-protocol, .hub-figure), as on every hub page here; each
// card is one link, and nothing else is a control. Touched on 2026-12-07 for one status word (the v1.0 release),
// so the layout stays as it renders today.
import type { Metadata } from 'next';
import { SITE, PROTOCOL_PEERS, PROTOCOL_VERSION } from '@/lib/site';
import { HubArchetype } from '@/components/HubArchetype';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'The Protocol Stack',
  description:
    'Three protocols for AI-native operations: MCP (capability), HCP (human context) and VCP (methodology), which sits atop the other two. Each layer is necessary; none is sufficient on its own.',
  openGraph: { url: SITE.url + '/protocol-stack', images: ['/og/og-protocol-stack.jpg'] },
  alternates: { canonical: SITE.url + '/protocol-stack' },
};

interface ProtocolCard {
  band: 'mcp' | 'vcp' | 'hcp';
  id: string;
  name: string;
  scope: string;
  owner: string;
  status: string;
  href: string;
  linkLabel: string;
  external: boolean;
}

const PROTOCOLS: ProtocolCard[] = [
  {
    band: 'mcp',
    id: 'MCP',
    name: 'Model Context Protocol',
    scope: 'The capability layer. How AI systems reach tools, data, and external context — capability surfaces that make models operate against arbitrary software substrates.',
    owner: 'Anthropic',
    status: 'Released · 2024',
    href: PROTOCOL_PEERS.mcp.url,
    linkLabel: 'modelcontextprotocol.io',
    external: true,
  },
  {
    band: 'hcp',
    id: 'HCP',
    name: 'Human Context Protocol',
    scope: 'The human-context layer. How AI systems represent and respect human intent, authority, preferences, and history — so capability never gets aimed at the wrong audience.',
    owner: 'Community',
    status: 'HCP-Lang · Mar 2026',
    href: PROTOCOL_PEERS.hcp.url,
    linkLabel: 'humancontextprotocol.com',
    external: true,
  },
  {
    band: 'vcp',
    id: 'VCP',
    name: 'Value Creation Protocol',
    scope: 'The methodology layer. It gives organizations the ability to translate AI capability and human context into realized value for all stakeholders.',
    owner: 'Value-First Team',
    status: `v${PROTOCOL_VERSION}`,
    href: '/positioning',
    linkLabel: 'Read the positioning paper',
    external: false,
  },
];

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AI-native protocol stack',
  itemListOrder: 'https://schema.org/ItemListUnordered',
  numberOfItems: PROTOCOLS.length,
  itemListElement: PROTOCOLS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `${p.id} — ${p.name}`,
    url: p.external ? p.href : `${SITE.url}${p.href}`,
  })),
};

export default function ProtocolStackPage() {
  return (
    <>
      <JsonLd data={itemListLd} />
      <HubArchetype
        eyebrow="§ The Protocol Stack"
        title="Three protocols. VCP sits atop two, and inherits from neither."
        lead="MCP gives AI systems capability. HCP gives AI systems human context. VCP gives organizations methodology: the ability to translate AI capability and human context into realized value for all stakeholders. The stack reads bottom-up as capability, context, methodology. Each layer is necessary; none is sufficient on its own. This page indexes the three; the bodies live on their own homes."
      >
        <ul className="hub-grid">
          {PROTOCOLS.map((p) => (
            <li key={p.id}>
              <a
                href={p.href}
                className={`hub-protocol hub-protocol-${p.band}`}
                target={p.external ? '_blank' : undefined}
                rel={p.external ? 'noopener noreferrer' : undefined}
              >
                <div className="hub-protocol-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/assets/marks/${p.band}-mark-tight.png`}
                    alt=""
                    width={32}
                    height={32}
                    className="hub-protocol-mark"
                  />
                  <span className="hub-protocol-id">{p.id}</span>
                </div>
                <div className="hub-protocol-body">
                  <h2 className="hub-protocol-name">{p.name}</h2>
                  <p className="hub-protocol-scope">{p.scope}</p>
                  <dl className="hub-protocol-meta">
                    <div className="hub-protocol-meta-row">
                      <dt className="hub-protocol-meta-label">Owner</dt>
                      <dd className="hub-protocol-meta-value">{p.owner}</dd>
                    </div>
                    <div className="hub-protocol-meta-row">
                      <dt className="hub-protocol-meta-label">Status</dt>
                      <dd className="hub-protocol-meta-value">{p.status}</dd>
                    </div>
                  </dl>
                  <div className="hub-protocol-foot">
                    <span className="hub-protocol-link">{p.linkLabel} &rarr;</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <figure className="hub-figure">
          <div className="hub-figure-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/diagrams/protocol-stack.svg"
              alt="Diagram of the AI-native protocol stack: MCP for capability at the bottom, HCP for human context above it, and VCP for methodology on top."
              width={880}
              height={440}
              loading="lazy"
            />
          </div>
          <figcaption className="hub-figure-caption">
            Three layers, read bottom-up. Each is necessary; none is sufficient on its own.
          </figcaption>
        </figure>
      </HubArchetype>
    </>
  );
}
