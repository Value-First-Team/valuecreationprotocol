/**
 * /encoding-stack — overview hub for Lexicon → VCP-Lang → Value Graph.
 * React port of src/pages/encoding-stack.astro. .encoding-* styling lives in
 * vcp-archetypes.css (ported from the page's <style> block).
 *
 * Each layer shows its own version (ruled 2026-12-07, MainBrain log.md 2026-12-07T19:30Z): the
 * overview states none of its own. Each layer's card prints its confirmed reference's first sentence and
 * its version, read through lib/stack-layers.ts, so the cards move with a pin bump. The paragraph on how
 * the layers work together is VCP-Lang's reference's own two sentences on where it sits. The page's
 * stack-wide framing (the lead, the description, "machine-parseable", "executable") is the protocol's
 * own, and waits for the protocol's walk.
 */
// hand-roll-exempt: a hub page in this site's own HubArchetype shell. The layer cards, the status box and the
// two prose sections are the markup vcp-archetypes.css dresses (.hub-grid/.hub-card, .encoding-meta,
// .encoding-intro/.encoding-close), as on every hub page here; the drawing is the site's Diagram. Nothing here is
// a control. Touched on 2026-12-07 for words only (the layers' confirmed words), so the layout stays as it renders today.
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { HubArchetype } from '@/components/HubArchetype';
import { Diagram } from '@/components/Diagram';
import { LEXICON, VCP_LANG, VALUE_GRAPH } from '@/lib/stack-layers';

export const metadata: Metadata = {
  title: 'Encoding Stack',
  description:
    'The three-layer substrate that makes VCP machine-parseable: Lexicon (lexical), VCP-Lang (structural), Value Graph (relational).',
  openGraph: { url: SITE.url + '/encoding-stack', images: ['/og/og-encoding-stack.jpg'] },
  alternates: { canonical: SITE.url + '/encoding-stack' },
};

const LAYER_CARDS = [
  {
    eyebrow: 'Layer A',
    title: 'Lexicon (lexical)',
    body: LEXICON.firstSentence,
    cta: `Read the Lexicon reference v${LEXICON.version}`,
    href: '/lexicon',
  },
  {
    eyebrow: 'Layer B',
    title: 'VCP-Lang (structural)',
    body: VCP_LANG.firstSentence,
    cta: `Read the VCP-Lang reference v${VCP_LANG.version}`,
    href: '/vcp-lang',
  },
  {
    eyebrow: 'Layer C',
    title: 'Value Graph (relational)',
    body: VALUE_GRAPH.firstSentence,
    cta: `Read the Value Graph reference v${VALUE_GRAPH.version}`,
    href: '/value-graph',
  },
];

export default function EncodingStackPage() {
  return (
    <HubArchetype
      eyebrow="Substrate · Overview"
      title="The Encoding Stack"
      lead="VCP requires substrate to be machine-parseable. The substrate is a three-layer encoding stack — lexical, structural, relational."
    >
      <dl className="encoding-meta" aria-label="Document status">
        <div className="encoding-meta-row">
          <dt className="encoding-meta-label">Status</dt>
          <dd className="encoding-meta-value encoding-meta-status">Active</dd>
        </div>
        <div className="encoding-meta-row">
          <dt className="encoding-meta-label">Verified</dt>
          <dd className="encoding-meta-value">26 December 2026</dd>
        </div>
        <div className="encoding-meta-row">
          <dt className="encoding-meta-label">Cite</dt>
          <dd className="encoding-meta-value">valuecreationprotocol.com/encoding-stack</dd>
        </div>
      </dl>

      <Diagram
        name="encoding-stack"
        alt="The protocol's encoding stack has three layers: the Lexicon, VCP-Lang and the Value Graph. The records are written in the Lexicon's words, and the Value Graph is built on them."
      />

      <section className="encoding-intro">
        <h2 className="t-h2">Why an encoding stack</h2>
        <p>
          Foundation models default to industrial-age vocabulary because that vocabulary dominates
          training data. Prompt engineering can shift outputs at the surface, but the underlying
          defaults reassert under load — under context pressure, ambiguity, or when the model has to
          reason about novel situations.
        </p>
        <p>
          The encoding stack gives VCP a substrate that does not depend on prompt-level overrides.
        </p>
      </section>

      <section className="encoding-layers">
        <p className="t-eyebrow encoding-layers-eyebrow">The three layers</p>
        <ul className="hub-grid">
          {LAYER_CARDS.map((card) => (
            <li key={card.href}>
              <a href={card.href} className="hub-card">
                <p className="hub-card-eyebrow">{card.eyebrow}</p>
                <h3 className="hub-card-title">{card.title}</h3>
                <p className="hub-card-body">{card.body}</p>
                <div className="hub-card-foot">
                  <span className="hub-card-meta">{card.cta}</span>
                  <span aria-hidden="true" className="hub-card-arrow">
                    &rarr;
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="encoding-close">
        <h2 className="t-h2">How the layers work together</h2>
        <p>
          The protocol&apos;s encoding stack has three layers: the Lexicon, VCP-Lang and the Value
          Graph. The records are written in the Lexicon&apos;s words, and the Value Graph is built on
          them.
        </p>

        <h2 className="t-h2">Status</h2>
        <p>Each layer carries its own version and status on its own page.</p>
        <p>
          The encoding stack is not VCP. It is the substrate that makes VCP executable. VCP can be
          referenced without invoking the encoding stack; the encoding stack should not be referenced
          without invoking VCP, because the stack exists to serve the protocol.
        </p>
      </section>
    </HubArchetype>
  );
}
