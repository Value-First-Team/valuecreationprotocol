/**
 * /lexicon — the Value-First Lexicon, Layer A of the encoding stack.
 *
 * THE REFERENCE IS THE RECORD'S, READ FROM THE PINNED SNAPSHOT, the way /value-graph prints the Value Graph's
 * (confirmed 2026-12-07; the page text is the Lexicon walk's PROPOSED-WORDING Part 2). The body is the Value-First
 * Lexicon's canonical reference, a copy of its HubSpot Documentation record, from @vf/value-path-core/canon-data,
 * with its team-only blocks left out by lib/markdown.ts. Its version and the day it was confirmed come from the same
 * copy, so the header moves with a pin bump and never says something the record does not.
 *
 * The line under the title is the one the page keeps on Chris's choice of 2026-12-07 ("Card gets it, page keeps
 * yours"); the card line is the card's. It is a literal here because /llms.txt reads each page's description as
 * written. After the body, the two ways in the page offers. No Sanity read.
 */
// hand-roll-exempt: the body mount — canon HTML in the site's spec-prose class inside the shared SpecArchetype
// shell, as /value-graph renders its reference; the two ways in are @vf/ui TextLinks.
import type { Metadata } from 'next';
import { TextLink } from '@vf/ui';
import { SITE } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { SpecArchetype } from '@/components/SpecArchetype';
import { renderCanonReference, STAGED_FILES } from '@/lib/markdown';
import { dayMonthYear } from '@/lib/stack-layers';

const LEAD = 'The Language of Value, in a form a business loads into its own records and its AI.';

export const metadata: Metadata = {
  title: 'Value-First Lexicon',
  description: 'The Language of Value, in a form a business loads into its own records and its AI.',
  openGraph: { url: SITE.url + '/lexicon', images: ['/og/og-lexicon.jpg'] },
  alternates: addressesOf('/lexicon'),
};

export default function LexiconPage() {
  const reference = renderCanonReference(STAGED_FILES.lexicon);

  return (
    <SpecArchetype
      layer="A"
      title="Value-First Lexicon"
      lead={LEAD}
      meta={[
        { label: 'Status', value: `v${reference.version} · CONFIRMED`, emphasis: 'status' },
        { label: 'Confirmed', value: dayMonthYear(reference.confirmed) },
        { label: 'Layer', value: 'A of 3 · vocabulary' },
        { label: 'Maintained by', value: 'Value-First Team' },
        { label: 'Cite', value: 'valuecreationprotocol.com/lexicon' },
      ]}
    >
      <div className="spec-prose" dangerouslySetInnerHTML={{ __html: reference.html }} />
      <nav className="spec-prose" aria-label="Ways in">
        <p>
          <TextLink href="https://valuefirstteam.com/language-of-value" external standalone>
            Read the words, one page each
          </TextLink>
        </p>
        <p>
          <TextLink href="/language-of-value" standalone>
            Give them to your AI
          </TextLink>
        </p>
      </nav>
    </SpecArchetype>
  );
}
