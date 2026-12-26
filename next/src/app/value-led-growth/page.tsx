/**
 * /value-led-growth — Value-Led Growth, printed from its reference: the copy of its HubSpot record in the pinned canon
 * snapshot, with its team-only blocks left out by lib/markdown.ts. Its version and the day it was confirmed come from the
 * same copy, so the page moves with a pin bump. Nothing about the framework is written here.
 */
import type { Metadata } from 'next';
import { SITE, METHODOLOGY_PAGES } from '@/lib/site';
import { CanonArchetype } from '@/components/CanonArchetype';
import { renderCanonReference, STAGED_FILES } from '@/lib/markdown';
import { dayMonthYear } from '@/lib/stack-layers';

const PATH = '/value-led-growth';

export const metadata: Metadata = {
  title: 'Value-Led Growth',
  description:
    'The growth framework an AI-native organization adopts. Growth as the natural consequence of value created across mutual stakeholders. Paired operationally with the Value Path.',
  openGraph: { url: SITE.url + PATH, images: ['/og/og-value-led-growth.jpg'] },
  alternates: { canonical: SITE.url + PATH },
};

export default function ValueLedGrowthPage() {
  const reference = renderCanonReference(STAGED_FILES.valueLedGrowthReference);
  const line = METHODOLOGY_PAGES.find((p) => p.href === PATH)?.line;
  if (!line) throw new Error(`${PATH}: no line for this page in METHODOLOGY_PAGES.`);

  return (
    <CanonArchetype
      eyebrow="Value-First framework"
      title="Value-Led Growth"
      lead={line}
      path={PATH}
      specMeta={[
        { label: 'Status', value: `v${reference.version} · canonical` },
        { label: 'Confirmed', value: dayMonthYear(reference.confirmed) },
        { label: 'Cite', value: 'valuecreationprotocol.com/value-led-growth' },
        { label: 'See also', value: '/manifestos/value-led-growth' },
      ]}
    >
      <div className="canon-callout">
        <p className="canon-callout-label">Two reads of the same idea</p>
        <p className="canon-callout-body">
          This page is the operating canon — declarative and addressable. For the long-form manifesto
          treatment, see <a href="/manifestos/value-led-growth">Value-Led Growth manifesto</a>.
        </p>
      </div>
      <section className="canon-prose" dangerouslySetInnerHTML={{ __html: reference.html }} />
    </CanonArchetype>
  );
}
