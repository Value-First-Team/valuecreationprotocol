/**
 * / — Homepage. What the protocol is, that it is open, and where to start.
 *
 * In order:
 *   1. the opening: the Protocol's name as the page's one h1, its definition word for word from the reference, and two
 *      ways in (Baldwin's words, approved by Chris 2026-12-26);
 *   2. the film, "What is Value-First": @vf/site-kit's PageVideoSpot with the approved 80% film and Chris's approved
 *      words, publishing one VideoObject that names this page;
 *   3. § 01 onward, with § 02's counts derived from the lists they count.
 *
 * TWO EARLIER RULINGS ARE REVERSED HERE, both by Chris on 2026-12-26 ("Yes to all 5"):
 *   - the opening's words stand above the film. On 2026-11-13 he had chosen nothing visible above it;
 *   - the twelve framework cards are off this page. On 2026-11-12 he had chosen the row of cards. /methodology holds
 *     them, one press away.
 *
 * ONE LEFT EDGE. The opening's words, the film and § 01 share VCP's 1120px measure: the film's inner column takes this
 * page's own measure class through PageVideoSpot's containerClassName (@vf/site-kit 0.238.0).
 */
// hand-roll-exempt: the protocol home's editorial front page. Its visual rhythm is
// the Homepage block of vcp-archetypes.css (.vcp-opening / .vcp-section / .vcp-peers),
// which is where this site's per-node design language is authored; the page emits the
// semantic markup that stylesheet dresses. The buttons are @vf/ui's Button, the film is
// @vf/site-kit's PageVideoSpot, and the global shell around it (SiteShell, header,
// footer, overlay root) is @vf/site-kit.
import type { Metadata } from 'next';
import { Button } from '@vf/ui';
import { countWordCapital } from '@vf/brand/methodology';
import { PageVideoSpot, WHAT_IS_VALUE_FIRST_WORDS, whatIsValueFirst80Percent } from '@vf/site-kit/video';
import { ProtocolMark } from '@/components/ProtocolMark';
import { SHARE_PICTURE, SITE, METHODOLOGY_PAGES, MANIFESTO_PAGES, ENCODING_PAGES, PROTOCOL_PEERS, PROTOCOL_VERSION } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Value Creation Protocol (VCP): an open protocol',
  description:
    'The Value Creation Protocol is the Value-First methodology expressed in a form that machine systems can parse, declare, and execute. Open to read, cite and use.',
  openGraph: {
    url: SITE.url + '/',
    images: [SHARE_PICTURE],
  },
  twitter: {
    card: 'summary_large_image',
    images: [SHARE_PICTURE],
  },
  alternates: addressesOf('/'),
};

const PEER_PROTOCOLS = [
  {
    id: 'MCP',
    name: 'Model Context Protocol',
    desc: 'The capability layer. How AI accesses tools, data, and models.',
    owner: 'Agentic AI Foundation',
    href: 'https://modelcontextprotocol.io',
    band: 'mcp' as const,
  },
  {
    id: 'HCP',
    name: 'Human Context Protocol',
    desc: 'The human-context layer. Human intent, authority, and history.',
    owner: 'Loyal Agents initiative',
    href: PROTOCOL_PEERS.hcp.url,
    band: 'hcp' as const,
  },
  {
    id: 'VCP',
    name: 'Value Creation Protocol',
    desc: 'The methodology layer. It translates AI capability and human context into realized value for all stakeholders.',
    owner: 'Value-First Team',
    href: '/',
    band: 'vcp' as const,
  },
];

// § 02's counts are derived from the lists they count (build 2's finding: the methodology door read 12 where the hub
// has 13). The encoding door counts the spec pages beside the stack's overview.
const ENCODING_SPECS = ENCODING_PAGES.filter((p) => p.href !== '/encoding-stack').length;

const ENTRY_CARDS = [
  {
    num: '§ 02.1',
    eyebrow: 'Encoding stack',
    title: 'Lexicon · VCP-Lang · Value Graph',
    body: "The protocol's encoding stack has three layers: the Lexicon, VCP-Lang and the Value Graph.",
    meta: `${ENCODING_SPECS} SPECS`,
    href: '/encoding-stack',
  },
  {
    num: '§ 02.2',
    eyebrow: 'Methodology canon',
    title: 'The Value Path, twelve traps, three orgs',
    body: `${countWordCapital(METHODOLOGY_PAGES.length)} long-form chapters covering the operating model AI-native organizations adopt to create value across customer, operations, and finance.`,
    meta: `${METHODOLOGY_PAGES.length} CHAPTERS`,
    href: '/methodology',
  },
  {
    num: '§ 02.3',
    eyebrow: 'Manifestos',
    title: 'Beyond leads. Beyond funnels.',
    body: 'Position pieces on why the industrial-age vocabulary of growth, sales, and operations can not carry an AI-native organization.',
    meta: `${MANIFESTO_PAGES.length} ESSAYS`,
    href: '/methodology#papers',
  },
];

const IMPLEMENTATIONS = [
  {
    name: 'Value-First Team',
    desc: 'AI-native coaching helps leaders and teams learn to work this way for themselves. The Build is for teams that want us to put it in place with them.',
    href: SITE.implementer.url,
    status: 'Canonical',
  },
];

const homeLd = {
  '@context': 'https://schema.org',
  '@type': 'DefinedTerm',
  name: SITE.name,
  termCode: 'VCP',
  description: metadata.description,
  url: SITE.url + '/',
  inLanguage: 'en',
  inDefinedTermSet: {
    '@type': 'DefinedTermSet',
    name: 'Value Creation Protocol Glossary',
    url: `${SITE.url}/glossary`,
  },
  isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: 'en' },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeLd} />

      {/* THE OPENING: the words, then the film. */}
      <div className="vcp-opening bg-vf-surface">
        <header className="vcp-opening-measure vcp-opening-words">
          <h1 className="canon-display">The Value Creation Protocol</h1>
          {/* From 768px the header's banner carries the version; below it that banner is hidden, so it stands here. */}
          <p className="canon-opening-version md:hidden">Version {PROTOCOL_VERSION}</p>
          <p className="t-lead">
            The{' '}
            <a href="/the-protocol">
              <strong>Value Creation Protocol (VCP)</strong>
            </a>{' '}
            is the protocol identity of the Value-First methodology — the
            methodology expressed in a form that machine systems can parse, declare, and execute without regressing to
            industrial-age defaults.
          </p>
          <p className="t-body">
            Put plainly: Value-First means you create value and give it before you ask for anything, and the Protocol is that
            way of working written so your AI can follow it too.
          </p>
          <p className="t-body">
            It&apos;s open. You may read it, quote it, cite it, teach it, build on it, and use it on your own work or your
            clients&apos; work, without asking us and without entering any agreement with us.
          </p>
          <p className="t-body">
            <strong>Start here:</strong> give it to your AI, or read the frameworks.
          </p>
          <div className="vcp-opening-actions">
            <Button asChild size="body" className="hover:text-primary-foreground">
              <a href="/give-this-to-your-ai">Give this to your AI</a>
            </Button>
            <Button asChild size="body" variant="outline-strong" className="hover:text-vcp-ink">
              <a href="/methodology">See every framework</a>
            </Button>
          </div>
        </header>
        <PageVideoSpot
          containerClassName="vcp-opening-measure"
          placement={whatIsValueFirst80Percent(SITE.url + '/')}
          tone="surface"
          eyebrow="Watch"
          words={WHAT_IS_VALUE_FIRST_WORDS}
        />
      </div>

      {/* § 01 · THE STACK */}
      <section className="vcp-section vcp-section-stack">
        <div className="vcp-section-inner">
          <p className="t-eyebrow vcp-section-eyebrow">§ 01 · The Stack</p>
          <h2 className="t-h2 vcp-section-h2">Three protocols. VCP sits atop two, and inherits from neither.</h2>
          <p className="t-lead vcp-section-lead">
            MCP gives AI systems capability. HCP gives AI systems human context. VCP gives organizations
            methodology: the ability to translate AI capability and human context into realized value for
            all stakeholders. The stack reads bottom-up as capability, context, methodology. Each layer is
            necessary; none is sufficient on its own.
          </p>

          <div className="vcp-peers">
            {PEER_PROTOCOLS.map((p) => {
              const ext = p.href.startsWith('http');
              return (
                <a
                  key={p.id}
                  href={p.href}
                  className={`vcp-peer vcp-peer-${p.band}`}
                  target={ext ? '_blank' : undefined}
                  rel={ext ? 'noopener' : undefined}
                >
                  <div className="vcp-peer-band">
                    <ProtocolMark protocol={p.band} size={36} className="vcp-peer-mark" />
                    <span className="vcp-peer-id">{p.id}</span>
                  </div>
                  <div className="vcp-peer-body">
                    <h3 className="vcp-peer-name">{p.name}</h3>
                    <p className="vcp-peer-desc">{p.desc}</p>
                    <p className="vcp-peer-owner">
                      <span className="vcp-peer-owner-label">owner</span>
                      <span className="vcp-peer-owner-name">{p.owner}</span>
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* § 02 · ENTER HERE */}
      <section className="vcp-section vcp-section-entries">
        <div className="vcp-section-inner">
          <p className="t-eyebrow vcp-section-eyebrow">§ 02 · Enter Here</p>
          <h2 className="t-h2 vcp-section-h2">Three doors in.</h2>
          <p className="t-lead vcp-section-lead">
            The protocol resolves at three different reading depths. Pick one. The others remain
            navigable from any page.
          </p>

          <div className="vcp-entries">
            {ENTRY_CARDS.map((card) => (
              <a href={card.href} className="vcp-entry" key={card.num}>
                <span className="vcp-entry-num">
                  {card.num} &middot; {card.eyebrow}
                </span>
                <h3 className="vcp-entry-title">{card.title}</h3>
                <p className="vcp-entry-body">{card.body}</p>
                <div className="vcp-entry-foot">
                  <span className="vcp-entry-meta">{card.meta}</span>
                  <span aria-hidden="true" className="vcp-entry-arrow">
                    &rarr;
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* § 03 · IMPLEMENTATIONS */}
      <section className="vcp-section vcp-section-implementations">
        <div className="vcp-section-inner">
          <p className="t-eyebrow vcp-section-eyebrow">§ 03 · Implementations</p>
          <h2 className="t-h2 vcp-section-h2">Implementations built on the protocol.</h2>
          <p className="t-lead vcp-section-lead">
            The protocol is open and platform-agnostic. Implementations are opinionated &mdash;
            they make choices about substrate, cadence, and delivery. Anyone may build one. The
            canonical implementation maintained by the originating firm is listed below.
          </p>

          <div className="vcp-implementations">
            {IMPLEMENTATIONS.map((impl) => (
              <a href={impl.href} target="_blank" rel="noopener" className="vcp-impl-card" key={impl.name}>
                <div className="vcp-impl-head">
                  <span className="vcp-impl-status">{impl.status}</span>
                  <span className="vcp-impl-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </div>
                <h3 className="vcp-impl-name">{impl.name}</h3>
                <p className="vcp-impl-desc">{impl.desc}</p>
                <p className="vcp-impl-foot">
                  <span className="vcp-impl-external">{impl.href.replace(/^https?:\/\//, '')}</span>
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* IMPLEMENTER ATTRIBUTION BAND */}
      <section className="vcp-implementer">
        <div className="vcp-implementer-inner">
          <p className="vcp-implementer-eyebrow">Implementers</p>
          <p className="vcp-implementer-body">
            VCP is originated and canonically implemented by{' '}
            <a href={SITE.implementer.url} target="_blank" rel="noopener" className="vcp-implementer-link">
              Value-First Team
            </a>
            . Anyone may read, cite, and operate the protocol independently of firm engagement.
          </p>
        </div>
      </section>
    </>
  );
}
