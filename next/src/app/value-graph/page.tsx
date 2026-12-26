/**
 * /value-graph — the Value Graph, Layer C of the encoding stack.
 *
 * THE REFERENCE IS THE RECORD'S, READ FROM THE PINNED SNAPSHOT (Chris, 2026-12-04: the reference "Land it
 * (Recommended)"; the May page "As drafted (Recommended)"). The body is the Value Graph's canonical reference,
 * a copy of its HubSpot Documentation record, from @vf/value-path-core/canon-data, with its team-only blocks left
 * out by lib/markdown.ts. Its version and the day it was confirmed come from the same copy, so the header moves
 * with a pin bump and never says something the record does not.
 *
 * THEN THE MAY LINES HE KEPT. src/content/canon/value-graph-may-2026-kept.md holds what the May 2026 specification
 * said about the encoding stack as a whole, three lines that still hold, and the companion-documents line, word for
 * word, under the two headings of the brief he approved. The rest of the May text (its entity and relationship
 * lists and every section built on them) left the page with this change; it is in git history. Two of the kept lines
 * described VCP-Lang as grammar declaring postures; they changed on 2026-12-07 with VCP-Lang's confirm, which carried
 * that reversal by name, and now use the confirmed VCP-Lang reference's own words. Two more followed the same day as
 * small fixes of that ruling: Layer C's second sentence is the Value Graph's card line (its "those declarations" no
 * longer pointed at anything), and the companion line names and links the Lexicon and VCP-Lang pages, which print
 * their own versions.
 *
 * The lead is the Value Graph's card line, read from the same snapshot's vocabulary. No Sanity read.
 */
// hand-roll-exempt: the body mount — canon HTML in the site's spec-prose class inside the shared SpecArchetype
// shell, as /lexicon and /vcp-lang render theirs; nothing here is a control.
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { SpecArchetype } from '@/components/SpecArchetype';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { renderCanonReference, renderStagedMarkdown, STAGED_FILES } from '@/lib/markdown';
import { VALUE_GRAPH, dayMonthYear } from '@/lib/stack-layers';

const LEAD = VALUE_GRAPH.cardLine;

export const metadata: Metadata = {
  title: 'Value Graph',
  description: PAGE_DESCRIPTIONS['/value-graph'],
  openGraph: { url: SITE.url + '/value-graph', images: ['/og/og-value-graph.jpg'] },
  alternates: addressesOf('/value-graph'),
};

export default function ValueGraphPage() {
  const reference = renderCanonReference(STAGED_FILES.valueGraph);
  const { html: keptHtml } = renderStagedMarkdown(STAGED_FILES.valueGraphMayKept);

  return (
    <SpecArchetype
      layer="C"
      title="Value Graph"
      lead={LEAD}
      meta={[
        { label: 'Status', value: `v${reference.version} · CONFIRMED`, emphasis: 'status' },
        { label: 'Confirmed', value: dayMonthYear(reference.confirmed) },
        { label: 'Layer', value: 'C of 3 · relational structure' },
        { label: 'Cite', value: 'valuecreationprotocol.com/value-graph' },
      ]}
    >
      <div className="spec-prose" dangerouslySetInnerHTML={{ __html: reference.html }} />
      <div className="spec-prose" dangerouslySetInnerHTML={{ __html: keptHtml }} />
    </SpecArchetype>
  );
}
