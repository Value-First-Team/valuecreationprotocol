/**
 * /value-led-growth/reference — Value-Led Growth's reference, whole: the copy of its HubSpot record in the pinned canon
 * snapshot, with its team-only blocks left out by lib/markdown.ts. Its version and the day it was confirmed come from the
 * same copy, so the page moves with a pin bump.
 */
// hand-roll-exempt: the raw tag below is the `canon-prose` body mount of the CanonArchetype vocabulary, as every canon
// page on this site renders its reference; the way back is @vf/site-kit's BackLink and nothing here is a control.
import type { Metadata } from 'next';
import { BackLink } from '@vf/site-kit/back-link';
import { ReferenceContents, withSectionAddresses } from '@vf/site-kit/framework';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { SITE } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { CanonArchetype } from '@/components/CanonArchetype';
import { renderCanonReference, STAGED_FILES } from '@/lib/markdown';
import { dayMonthYear } from '@/lib/stack-layers';

const PATH = '/value-led-growth/reference';

export const metadata: Metadata = {
  title: 'Value-Led Growth: full reference',
  description: PAGE_DESCRIPTIONS[PATH],
  openGraph: { url: SITE.url + PATH, images: ['/og/og-value-led-growth.jpg'] },
  alternates: addressesOf(PATH),
};

export default function ValueLedGrowthReferencePage() {
  const ref = renderCanonReference(STAGED_FILES.valueLedGrowthReference);
  const { html, sections } = withSectionAddresses(ref.html);
  return (
    <CanonArchetype
      eyebrow="Value-Led Growth"
      title="Value-Led Growth"
      path={PATH}
      specMeta={[
        { label: 'Status', value: `v${ref.version} · canonical` },
        { label: 'Confirmed', value: dayMonthYear(ref.confirmed) },
        { label: 'Cite', value: `valuecreationprotocol.com${PATH}` },
      ]}
    >
      <BackLink href="/value-led-growth" label="Value-Led Growth" followReferrer={false} />
      <ReferenceContents sections={sections} />
      <section className="canon-prose" data-vf-reference-body="" dangerouslySetInnerHTML={{ __html: html }} />
    </CanonArchetype>
  );
}
