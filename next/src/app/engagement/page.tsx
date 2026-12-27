/**
 * /engagement — Read · Use · Correct · Get help. React port
 * of src/pages/engagement.astro. .hub-pathway* / .hub-attribution styling lives
 * in vcp-archetypes.css (HubArchetype block).
 */
// hand-roll-exempt: a hub page in this site's own HubArchetype shell. The four ways in and the attribution band are
// the markup vcp-archetypes.css dresses (.hub-pathway*, .hub-attribution), as on every hub page here; each link is
// a plain anchor. Touched on 2026-12-07 for words only (the Lexicon and VCP-Lang release), so the layout stays as it
// renders today.
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { HubArchetype } from '@/components/HubArchetype';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Engagement',
  description:
    'Four ways to take part in the Value Creation Protocol: read it, use it, correct it, or get help putting it to work.',
  openGraph: { url: SITE.url + '/engagement', images: ['/og/og-engagement.jpg'] },
  alternates: { canonical: SITE.url + '/engagement' },
};

interface PathwayLink {
  label: string;
  href: string;
  external?: boolean;
}
interface Pathway {
  num: string;
  title: string;
  body: string;
  links: PathwayLink[];
}

const PATHWAYS: Pathway[] = [
  {
    num: '§ 01 · Read',
    title: 'Read',
    body: 'Start here if you are new: the home page for what it is, the methodology for how it works, and the Protocol\'s own page for why.',
    links: [
      { label: 'Protocol home', href: '/' },
      { label: 'Give this to your AI', href: '/give-this-to-your-ai' },
      { label: 'Methodology', href: '/methodology' },
      { label: 'What the Value Creation Protocol is', href: '/the-protocol' },
      { label: 'Glossary', href: '/glossary' },
    ],
  },
  {
    num: '§ 02 · Use',
    title: 'Use',
    body: 'Use it in your own organization. It applies to any system serving as the operational substrate. Current best-fit implementation: HubSpot.',
    links: [
      { label: 'Encoding stack', href: '/encoding-stack' },
      { label: 'HubSpot as CVP', href: '/hubspot-cvp' },
      { label: 'Three-Org Model', href: '/three-orgs' },
      { label: 'Four Unified Views', href: '/unified-views' },
    ],
  },
  {
    num: '§ 03 · Correct',
    title: 'Correct',
    body: 'Corrections are welcome, to the frameworks and to the Value Graph. Write to chris.carolan@valuefirstteam.com.',
    links: [
      { label: 'Value Graph', href: '/value-graph' },
      { label: 'GitHub', href: SITE.github, external: true },
    ],
  },
];

const REACH = {
  num: '§ 04 · Get help',
  title: 'Get help',
  body: [
    "If you want help putting it to work, Value-First Team does that. You don't need us to use the protocol.",
    'AI-native coaching helps leaders and teams learn to work this way for themselves. The Build is for teams that want us to put it in place with them.',
  ],
  cta: 'valuefirstteam.com',
  href: SITE.implementer.url,
};

/** Where a reader sent on from the old /ai-native-shift page finds what it was about. */
const SHIFT = {
  name: 'The AI-Native Shift.',
  line: 'The shift a company makes when AI stops being a tool it adds and becomes the substrate it operates on. A methodology, not a program.',
  href: 'https://ainativeshift.com/shift',
};

const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Engagement pathways',
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  numberOfItems: 4,
  itemListElement: [
    ...PATHWAYS.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${SITE.url}/engagement#${p.title.toLowerCase()}`,
    })),
    { '@type': 'ListItem', position: 4, name: REACH.title, url: REACH.href },
  ],
};

export default function EngagementPage() {
  return (
    <>
      <JsonLd data={itemListLd} />
      <HubArchetype
        eyebrow="§ Engagement"
        title="Four ways in. One open protocol."
        lead="The protocol is open. You can read it, use it and suggest corrections without asking us. If you want help putting it to work, you can ask."
      >
        <ul className="hub-grid hub-grid-pathways">
          {PATHWAYS.map((p) => (
            <li id={p.title.toLowerCase()} key={p.title}>
              <article className="hub-pathway">
                <header className="hub-pathway-head">
                  <span className="hub-pathway-num">{p.num}</span>
                </header>
                <h2 className="hub-pathway-title">{p.title}</h2>
                <p className="hub-pathway-body">{p.body}</p>
                <ul className="hub-pathway-list">
                  {p.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}

          <li id={REACH.title.toLowerCase().replace(/\s+/g, '-')}>
            <article className="hub-pathway hub-pathway-invert">
              <header className="hub-pathway-head">
                <span className="hub-pathway-num">{REACH.num}</span>
              </header>
              <h2 className="hub-pathway-title">{REACH.title}</h2>
              {REACH.body.map((p) => (
                <p className="hub-pathway-body" key={p}>
                  {p}
                </p>
              ))}
              <a href={REACH.href} target="_blank" rel="noopener noreferrer" className="hub-pathway-cta">
                {REACH.cta} <span aria-hidden="true">&rarr;</span>
              </a>
              <p className="hub-pathway-note">
                VCP was originated and is canonically implemented by Value-First Team. The protocol
                does not require firm engagement.
              </p>
              <p className="hub-pathway-note">
                <strong>{SHIFT.name}</strong> {SHIFT.line}{' '}
                <a href={SHIFT.href} target="_blank" rel="noopener noreferrer">
                  ainativeshift.com/shift
                </a>
              </p>
            </article>
          </li>
        </ul>
      </HubArchetype>
    </>
  );
}
