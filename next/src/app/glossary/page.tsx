/**
 * /glossary: every word of the Language of Value whose home is this site, each with its one line and a link to its own page. The
 * Protocol's own terms come first, then the frameworks and their parts, then the rest, then the words to stop saying.
 *
 * Every word has a place here, `#term-<word>`, by canon's name for it: the page of each word links back to its place, and so may
 * anyone. The words and their order come from lib/glossary.ts; only the Protocol's own definitions are held in this file (its
 * three layers' come from their references, lib/stack-layers.ts).
 * .glossary-* styling lives in vcp-archetypes.css.
 */
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import type { VocabTerm } from '@vf/recipes/vocabulary';
import { firstDead } from '@vf/recipes/vocabulary';
import { HubArchetype } from '@/components/HubArchetype';
import { JsonLd } from '@/components/JsonLd';
import { WORDS, groupWords, wordPath } from '@/lib/glossary';
import { SITE } from '@/lib/site';
import { LEXICON, VCP_LANG, VALUE_GRAPH } from '@/lib/stack-layers';

export const metadata: Metadata = {
  title: 'Glossary',
  description: 'Every word of the Language of Value, each with a page of its own: the Protocol\'s own terms, the frameworks and their parts, and the words to stop saying.',
  openGraph: { url: SITE.url + '/glossary', images: ['/og/og-glossary.jpg'] },
  alternates: { canonical: SITE.url + '/glossary' },
};

/**
 * The Protocol's own terms, defined as the Protocol defines them. `word` is the term's page here; the two without one have no page
 * in canon yet. `link` is where the term's subject has a page of its own, on this site or its owner's.
 */
const PROTOCOL_TERMS: ReadonlyArray<{ term: string; word?: string; def: string; link?: string }> = [
  {
    term: 'Value Creation Protocol (VCP)',
    word: 'value-creation-protocol',
    def: 'The protocol identity of the Value-First methodology — the methodology expressed in a form that machine systems can parse, declare, and execute without regressing to industrial-age defaults. Sits atop MCP and HCP in the AI-native protocol stack.',
    link: '/the-protocol',
  },
  {
    term: 'Model Context Protocol (MCP)',
    word: 'mcp',
    def: 'Gives AI systems capability — the ability to call tools, read context, and act in external systems. The bottom layer of the AI-native protocol stack.',
    link: 'https://modelcontextprotocol.io',
  },
  {
    term: 'Human Context Protocol (HCP)',
    word: 'hcp',
    def: 'Gives AI systems human context — the ability to represent and respect the interests, agency, and lived reality of the humans involved. The middle layer of the protocol stack.',
  },
  {
    term: 'CVP (Customer Value Platform)',
    word: 'cvp',
    def: 'A Customer Value Platform (CVP) is a unified business system that enables organizations to recognize, create, deliver, and multiply customer value across all functions—replacing fragmented tool stacks with coherent operational capability. Current best-fit implementation: HubSpot.',
    link: '/cvp-vs-vcp',
  },
  {
    term: 'Encoding Stack',
    def: 'The protocol\'s encoding stack has three layers: the Lexicon, VCP-Lang and the Value Graph.',
    link: '/encoding-stack',
  },
  {
    term: 'Value-First Lexicon',
    word: 'value-first-lexicon',
    // Each layer's entry is its confirmed reference's first sentence, read from the pinned snapshot (lib/stack-layers.ts).
    def: `Layer A of the encoding stack. ${LEXICON.firstSentence}`,
    link: '/lexicon',
  },
  {
    term: 'VCP-Lang',
    word: 'vcp-lang',
    def: `Layer B of the encoding stack. ${VCP_LANG.firstSentence}`,
    link: '/vcp-lang',
  },
  {
    term: 'Value Graph',
    word: 'value-graph',
    def: `Layer C of the encoding stack. ${VALUE_GRAPH.firstSentence}`,
    link: '/value-graph',
  },
  {
    term: 'Value Activated',
    def: 'The commercial state in which value has started flowing — what an industrial-age protocol would call "closed-won." Replaces the closing vocabulary because the relationship is beginning, not ending.',
  },
  {
    term: 'Mutual Value Creation',
    word: 'mutual-value-creation',
    def: 'Value is created across stakeholders, not extracted from them.',
  },
  {
    term: 'Configuration Over Customization',
    word: 'configuration-over-customization',
    def: 'VCP favors configuring native platform capability over customizing bespoke architecture.',
  },
  {
    term: 'Just-In-Time Over Just-In-Case',
    word: 'just-in-time-over-just-in-case',
    def: 'Operations are designed to deliver capability when needed, not to accumulate capability against hypothetical need.',
  },
  {
    term: 'Context as Substrate',
    word: 'context-as-substrate',
    def: 'Context is not an input to operations — it is the substrate on which operations run.',
  },
  {
    term: 'Relationships Over Transactions',
    word: 'relationships-over-transactions',
    def: 'Relationships are the unit of value creation; transactions are events within relationships.',
  },
  {
    term: 'AI-Native Shift',
    word: 'the-ai-native-shift',
    def: 'The shift a company makes when AI stops being a tool it adds and becomes the substrate it operates on. A methodology, not a program.',
  },
  {
    term: 'Value-Led Growth',
    word: 'value-led-growth',
    def: "Growing by creating more value for more people, rather than by extracting more from the same people. Its one question: 'are we creating more value today than yesterday?' Growth as the consequence of value, never a target pursued at value's expense.",
    link: '/value-led-growth',
  },
  {
    term: 'Value Realities',
    word: 'value-realities',
    def: "The Value Realities are natural patterns that align with how value actually wants to move through human systems. They serve as the 'what to do instead' when organizations recognize they're caught in Complexity Traps. There are fourteen. Twelve are paired with the Complexity Trap they counter; two answer no trap.",
    link: '/realities',
  },
];

const word = (slug: string): VocabTerm => {
  const found = WORDS.find((w) => w.slug === slug);
  if (!found) throw new Error(`/glossary: "${slug}" is in the Protocol's own list and has no page here.`);
  return found;
};

const LISTED = new Set(PROTOCOL_TERMS.flatMap((t) => t.word ?? []));
const { frameworks, rest, stop } = groupWords(LISTED);
const inFrameworks = frameworks.flatMap((f) => [...(LISTED.has(f.word.slug) ? [] : [f.word]), ...f.parts]);

const GROUPS = [
  { id: 'protocol-stack', title: "The Protocol's own terms", count: PROTOCOL_TERMS.length },
  { id: 'frameworks', title: 'The frameworks and their parts', count: inFrameworks.length },
  { id: 'vocabulary', title: 'The rest of the vocabulary', count: rest.length },
  { id: 'stop-saying', title: 'Words to stop saying', count: stop.length },
] as const;

// Each word stands in the list once, so each has one place on the page.
const places = [...LISTED, ...[...inFrameworks, ...rest, ...stop].map((w) => w.slug)];
if (places.length !== WORDS.length || new Set(places).size !== WORDS.length) {
  throw new Error(`/glossary lists ${places.length} words (${new Set(places).size} different); ${WORDS.length} have a page.`);
}

const jsonLdDefinedTerms = {
  '@context': 'https://schema.org',
  '@type': 'DefinedTermSet',
  name: 'Value Creation Protocol Glossary',
  url: `${SITE.url}/glossary`,
  hasDefinedTerm: [
    ...PROTOCOL_TERMS.map((t) => ({ name: t.term, description: t.def, url: t.word && wordPath(word(t.word)) })),
    ...[...inFrameworks, ...rest, ...stop].map((w) => ({ name: w.term, description: w.flavor, url: wordPath(w) })),
  ].map(({ url, ...term }) => ({
    '@type': 'DefinedTerm',
    ...term,
    ...(url ? { url: SITE.url + url } : {}),
    inDefinedTermSet: `${SITE.url}/glossary`,
  })),
};

/** One word and its line. */
function Entry({ id, name, href, children }: { id?: string; name: string; href?: string; children: ReactNode }) {
  return (
    <div className="glossary-entry" id={id}>
      <dt className="glossary-term">
        {href ? (
          <a href={href} className="glossary-word">
            {name}
          </a>
        ) : (
          name
        )}
      </dt>
      <dd className="glossary-def">{children}</dd>
    </div>
  );
}

function Words({ words }: { words: readonly VocabTerm[] }) {
  return (
    <dl className="glossary-entries">
      {words.map((w) => (
        <Entry key={w.slug} id={`term-${w.slug}`} name={w.term} href={wordPath(w)}>
          {w.flavor}
          {w.isLoadedWordSwap && <span className="glossary-instead">Instead of “{firstDead(w.sayInsteadOf)}”</span>}
        </Entry>
      ))}
    </dl>
  );
}

function Section({ index, children }: { index: number; children: ReactNode }) {
  const { id, title } = GROUPS[index];
  return (
    <section id={id} className="glossary-section" aria-labelledby={`${id}-title`}>
      <h2 className="t-h2 glossary-section-title" id={`${id}-title`}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function GlossaryPage() {
  return (
    <>
      <JsonLd data={jsonLdDefinedTerms} />
      <HubArchetype eyebrow="Reference" title="Glossary" lead="Every word of the Language of Value, with its one line. Open a word for its own page.">
        <nav className="glossary-toc" aria-label="On this page">
          <ul className="glossary-toc-list">
            {GROUPS.map((g) => (
              <li className="glossary-toc-item" key={g.id}>
                <a href={`#${g.id}`} className="glossary-toc-link">
                  {g.title} <span className="glossary-toc-count">{g.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Section index={0}>
          <p>
            The frameworks have their own pages: see <a href="/methodology" className="glossary-word">the methodology</a>.
          </p>
          <dl className="glossary-entries">
            {PROTOCOL_TERMS.map((t) => (
              <Entry key={t.term} id={t.word && `term-${t.word}`} name={t.term} href={t.word && wordPath(word(t.word))}>
                {t.def}
                {t.link &&
                  (t.link.startsWith('http') ? (
                    <a href={t.link} target="_blank" rel="noopener" className="glossary-link" aria-label={`${t.term}: its own site`}>
                      ↗
                    </a>
                  ) : (
                    <a href={t.link} className="glossary-link" aria-label={`${t.term}: read more`}>
                      →
                    </a>
                  ))}
              </Entry>
            ))}
          </dl>
        </Section>

        <Section index={1}>
          <ul className="glossary-toc-list glossary-frameworks">
            {frameworks.map(({ word: w }) => (
              <li className="glossary-toc-item" key={w.slug}>
                <a href={`#framework-${w.slug}`} className="glossary-toc-link">
                  {w.term}
                </a>
              </li>
            ))}
          </ul>
          {frameworks.map(({ word: w, parts }) => (
            <section key={w.slug} id={`framework-${w.slug}`} className="glossary-framework" aria-labelledby={`framework-${w.slug}-title`}>
              <h3 className="glossary-framework-title" id={`framework-${w.slug}-title`}>
                {w.term}
              </h3>
              <Words words={LISTED.has(w.slug) ? parts : [w, ...parts]} />
            </section>
          ))}
        </Section>

        <Section index={2}>
          <Words words={rest} />
        </Section>

        <Section index={3}>
          <Words words={stop} />
        </Section>

        <p className="glossary-foot">
          Glossary entries are drawn from the canonical methodology records. For any conflict between
          this page and a canon page, the canon page wins.
        </p>
      </HubArchetype>
    </>
  );
}
