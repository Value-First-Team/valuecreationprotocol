/**
 * /hubspot-cvp — HubSpot as a Customer Value Platform, printed from its reference in the pinned canon snapshot
 * (lib/markdown.ts), with its version and dates read from the reference's own header.
 */
import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { CanonArchetype } from '@/components/CanonArchetype';
import { renderHubspotCvpReference } from '@/lib/markdown';

export const metadata: Metadata = {
  title: 'HubSpot as Customer Value Platform',
  description:
    'HubSpot as the current best-fit implementation of a Customer Value Platform, the kind of platform the Value Creation Protocol runs on. Configuration over customization — the operating approach that lets VCP run on a commercial substrate without bespoke architecture.',
  openGraph: { url: SITE.url + '/hubspot-cvp', images: ['/og/og-hubspot-cvp.jpg'] },
  alternates: addressesOf('/hubspot-cvp'),
};

export default function HubspotCvpPage() {
  const { html: bodyHtml, version, effective } = renderHubspotCvpReference();

  return (
    <CanonArchetype
      eyebrow="HubSpot as CVP"
      title="HubSpot is the current best-fit implementation."
      lead="The Value Creation Protocol is platform-agnostic — but HubSpot is the substrate against which the protocol was designed, refined, and tested. Native objects, configuration depth, and broad public accessibility make it the current best-fit implementation of a Customer Value Platform. This page prints the reference for HubSpot as a Customer Value Platform."
      path="/hubspot-cvp"
      specMeta={[
        { label: 'Status', value: `v${version} · canonical` },
        { label: 'Effective', value: effective },
        { label: 'Verified', value: '26 December 2026' },
        { label: 'Cite', value: 'valuecreationprotocol.com/hubspot-cvp' },
      ]}
    >
      <section className="canon-prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />

      <div className="canon-callout">
        <p className="canon-callout-label">Naming clarification</p>
        <p className="canon-callout-body">
          CVP and VCP are not the same thing. CVP is a platform category. VCP is a protocol that runs
          on top of one. See the <a href="/cvp-vs-vcp">disambiguation page</a> for the boundary.
        </p>
      </div>

      <div className="canon-callout">
        <p className="canon-callout-label">Where this fits</p>
        <p className="canon-callout-body">
          HubSpot configured as a CVP is the substrate. The <a href="/value-path">Value Path</a> and{' '}
          <a href="/three-orgs">Three-Org Model</a> are operated against it. The{' '}
          <a href="/unified-views">Four Unified Views</a> are assembled across systems; this page shows the part
          HubSpot carries.
        </p>
      </div>
    </CanonArchetype>
  );
}
