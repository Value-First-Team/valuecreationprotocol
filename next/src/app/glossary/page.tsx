/**
 * /glossary — Full canonical vocabulary. React port of src/pages/glossary.astro.
 * Sources: the protocol's own terms, and the three layer references (lib/stack-layers.ts).
 * The Five Core Beliefs come from @vf/site-kit's frameworkDefinedTerms, the shared reader of
 * @vf/brand's one derived copy of canon (gated by main-brain-lint CN1): each belief by its full
 * "X over Y" name and canon's statement, linked to its own anchor on /beliefs.
 * .glossary-* styling lives in vcp-archetypes.css.
 */
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { HubArchetype } from '@/components/HubArchetype';
import { JsonLd } from '@/components/JsonLd';
import { frameworkDefinedTerms } from '@vf/site-kit/framework';
import { COMPLEXITY_TRAPS } from '@vf/brand';
import { LEXICON, VCP_LANG, VALUE_GRAPH } from '@/lib/stack-layers';

export const metadata: Metadata = {
  title: 'Glossary',
  description: 'The terms of the Value Creation Protocol: the protocol stack, the encoding stack and the claims it makes.',
  openGraph: { url: SITE.url + '/glossary', images: ['/og/og-glossary.jpg'] },
  alternates: { canonical: SITE.url + '/glossary' },
};

const PROTOCOL_TERMS: Array<{ term: string; def: string; link?: string }> = [
  {
    term: 'Value Creation Protocol (VCP)',
    def: 'The protocol identity of the Value-First methodology — the methodology expressed in a form that machine systems can parse, declare, and execute without regressing to industrial-age defaults. Sits atop MCP and HCP in the AI-native protocol stack.',
    link: '/positioning',
  },
  {
    term: 'Model Context Protocol (MCP)',
    def: 'Gives AI systems capability — the ability to call tools, read context, and act in external systems. The bottom layer of the AI-native protocol stack.',
    link: 'https://modelcontextprotocol.io',
  },
  {
    term: 'Human Context Protocol (HCP)',
    def: 'Gives AI systems human context — the ability to represent and respect the interests, agency, and lived reality of the humans involved. The middle layer of the protocol stack.',
  },
  {
    term: 'CVP (Customer Value Platform)',
    def: 'A Customer Value Platform (CVP) is a unified business system that enables organizations to recognize, create, deliver, and multiply customer value across all functions—replacing fragmented tool stacks with coherent operational capability. Current best-fit implementation: HubSpot.',
    link: '/cvp-vs-vcp',
  },
  {
    term: 'Encoding Stack',
    def: 'The three-layer substrate that makes VCP machine-parseable: Lexicon (lexical), VCP-Lang (structural), Value Graph (relational).',
    link: '/encoding-stack',
  },
  {
    term: 'Value-First Lexicon',
    // Each layer's entry is its confirmed reference's first sentence, read from the pinned snapshot (lib/stack-layers.ts).
    def: `Layer A of the encoding stack. ${LEXICON.firstSentence}`,
    link: '/lexicon',
  },
  {
    term: 'VCP-Lang',
    def: `Layer B of the encoding stack. ${VCP_LANG.firstSentence}`,
    link: '/vcp-lang',
  },
  {
    term: 'Value Graph',
    def: `Layer C of the encoding stack. ${VALUE_GRAPH.firstSentence}`,
    link: '/value-graph',
  },
  {
    term: 'Value Activated',
    def: 'The commercial state in which value has started flowing — what an industrial-age protocol would call "closed-won." Replaces the closing vocabulary because the relationship is beginning, not ending.',
  },
  {
    term: 'Mutual Value Creation',
    def: 'Value is created across stakeholders, not extracted from them.',
  },
  {
    term: 'Configuration Over Customization',
    def: 'VCP favors configuring native platform capability over customizing bespoke architecture.',
  },
  {
    term: 'Just-In-Time Over Just-In-Case',
    def: 'Operations are designed to deliver capability when needed, not to accumulate capability against hypothetical need.',
  },
  {
    term: 'Context as Substrate',
    def: 'Context is not an input to operations — it is the substrate on which operations run.',
  },
  {
    term: 'Relationships Over Transactions',
    def: 'Relationships are the unit of value creation; transactions are events within relationships.',
  },
  {
    term: 'AI-Native Shift',
    def: 'The shift a company makes when AI stops being a tool it adds and becomes the substrate it operates on. A methodology, not a program.',
  },
  {
    term: 'Value-Led Growth',
    def: "Growing by creating more value for more people, rather than by extracting more from the same people. Its one question: 'are we creating more value today than yesterday?' Growth as the consequence of value, never a target pursued at value's expense.",
    link: '/value-led-growth',
  },
  {
    term: 'Value Realities',
    def: "The Value Realities are natural patterns that align with how value actually wants to move through human systems. They serve as the 'what to do instead' when organizations recognize they're caught in Complexity Traps. There are fourteen. Twelve are paired with the Complexity Trap they counter; two answer no trap.",
    link: '/realities',
  },
];

type GlossarySection = {
  id: string;
  title: string;
  entries: Array<{ term: string; def: string; link?: string }>;
};

export default function GlossaryPage() {
  const sections: GlossarySection[] = [
    { id: 'protocol-stack', title: 'Protocol Stack & Encoding Stack', entries: PROTOCOL_TERMS },
  ];

  const jsonLdDefinedTerms = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Value Creation Protocol Glossary',
    url: 'https://valuecreationprotocol.com/glossary',
    hasDefinedTerm: sections.flatMap((s) =>
      s.entries.map((e) => ({
        '@type': 'DefinedTerm',
        name: e.term,
        description: e.def,
        inDefinedTermSet: 'https://valuecreationprotocol.com/glossary',
      }))
    ),
  };

  return (
    <>
      <JsonLd data={jsonLdDefinedTerms} />
      <HubArchetype
        eyebrow="Reference"
        title="Glossary"
        lead="The vocabulary VCP fixes. Industrial-age defaults sit nearby in the encoding work; this page lists the load-bearing terms VCP commits to."
      >
        {sections.map((section) => (
          <section id={section.id} className="glossary-section" key={section.id}>
            <h2 className="t-h2 glossary-section-title">{section.title}</h2>
            <p>
              The frameworks have their own pages: see <a href="/methodology">the methodology</a>.
            </p>
            <dl className="glossary-entries">
              {section.entries.map((entry, i) => (
                <div className="glossary-entry" key={entry.term + i}>
                  <dt className="glossary-term">{entry.term}</dt>
                  <dd className="glossary-def">
                    {entry.def}
                    {entry.link &&
                      (entry.link.startsWith('http') ? (
                        <a href={entry.link} target="_blank" rel="noopener" className="glossary-link">
                          ↗
                        </a>
                      ) : (
                        <a href={entry.link} className="glossary-link">
                          →
                        </a>
                      ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <p className="glossary-foot">
          Glossary entries are drawn from the canonical methodology records. For any conflict between
          this page and a canon page, the canon page wins.
        </p>
      </HubArchetype>
    </>
  );
}
