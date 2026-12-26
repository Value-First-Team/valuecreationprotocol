/**
 * /vcp-lang — VCP-Lang, Layer B of the encoding stack.
 *
 * THE REFERENCE IS THE RECORD'S, READ FROM THE PINNED SNAPSHOT, the way /value-graph prints the Value Graph's
 * (confirmed 2026-12-07; the page text is the VCP-Lang walk's PROPOSED-WORDING Part 2, as Chris was shown it at the
 * confirm). The body is VCP-Lang's canonical reference, a copy of its HubSpot Documentation record, from
 * @vf/value-path-core/canon-data, with its team-only blocks left out by lib/markdown.ts. Its version and the day it
 * was confirmed come from the same copy.
 *
 * The line under the title is his confirmed sentence less its opening three words. It is a literal here because
 * /llms.txt reads each page's description as written. After the body, the two ways in: the sections of CARE and
 * Value Accounting he walked on 2026-12-02, which this page points to and does not restate. No Sanity read.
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

const LEAD =
  "The form the protocol's records take: a record of what you intend and for whom, a record of what someone actually received in their own words, the promises in between, and how they link.";

export const metadata: Metadata = {
  title: 'VCP-Lang',
  description:
    "The form the protocol's records take: a record of what you intend and for whom, a record of what someone actually received in their own words, the promises in between, and how they link.",
  openGraph: { url: SITE.url + '/vcp-lang', images: ['/og/og-vcp-lang.jpg'] },
  alternates: addressesOf('/vcp-lang'),
};

export default function VcpLangPage() {
  const reference = renderCanonReference(STAGED_FILES.vcpLang);

  return (
    <SpecArchetype
      layer="B"
      title="VCP-Lang"
      lead={LEAD}
      meta={[
        { label: 'Status', value: `v${reference.version} · CONFIRMED`, emphasis: 'status' },
        { label: 'Confirmed', value: dayMonthYear(reference.confirmed) },
        { label: 'Layer', value: 'B of 3' },
        { label: 'Maintained by', value: 'Value-First Team' },
        { label: 'Cite', value: 'valuecreationprotocol.com/vcp-lang' },
      ]}
    >
      <div className="spec-prose" dangerouslySetInnerHTML={{ __html: reference.html }} />
      <nav className="spec-prose" aria-label="Ways in">
        <p>
          <TextLink href="/care#vf-page-start-your-own" standalone>
            Start your own CARE record
          </TextLink>
        </p>
        <p>
          <TextLink href="/value-accounting#vf-page-start-your-own" standalone>
            Start your own book of value
          </TextLink>
        </p>
      </nav>
    </SpecArchetype>
  );
}
