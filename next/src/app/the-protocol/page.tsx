/**
 * /the-protocol — what the Value Creation Protocol is: its definition, where it sits, why it exists, its five claims, what it is
 * not, its encoding stack and the frameworks it stands on.
 *
 * Every passage is the Protocol's reference, printed from the pinned canon snapshot by lib/the-protocol.ts. Three things on the
 * page are not: the title, the description and the one plain sentence, which are Baldwin's (25 December 2026). The sentence says
 * it is an explanation. The version is the Protocol's own, as the banner states it, and never the reference's document number.
 */
// hand-roll-exempt: the body mount — canon HTML in the site's spec-prose class inside the shared SpecArchetype
// shell, as /lexicon, /vcp-lang and /value-graph render theirs; nothing here is a control.
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { SpecArchetype } from '@/components/SpecArchetype';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { addressesOf } from '@/lib/plain-text';
import { PROTOCOL_VERSION, SHARE_PICTURE, SITE } from '@/lib/site';
import { DEFINITION_HTML, DEFINITION_TEXT, SECTIONS_HTML } from '@/lib/the-protocol';

const PATH = '/the-protocol';

export const metadata: Metadata = {
  title: 'What the Value Creation Protocol is',
  description: PAGE_DESCRIPTIONS['/the-protocol'],
  openGraph: { url: SITE.url + PATH, images: [SHARE_PICTURE] },
  alternates: addressesOf(PATH),
};

const definedTermLd = {
  '@context': 'https://schema.org',
  '@type': 'DefinedTerm',
  name: SITE.name,
  termCode: 'VCP',
  description: DEFINITION_TEXT,
  url: SITE.url + PATH,
  inLanguage: 'en',
  inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'Value Creation Protocol Glossary', url: `${SITE.url}/glossary` },
};

export default function TheProtocolPage() {
  return (
    <>
      <JsonLd data={definedTermLd} />
      <SpecArchetype
        path={PATH}
        eyebrow="§ The Protocol"
        title="What the Value Creation Protocol is"
        lead={
          <>
            {DEFINITION_HTML.map((html) => (
              <p className="spec-lead" key={html} dangerouslySetInnerHTML={{ __html: html }} />
            ))}
            <div className="canon-callout spec-explains">
              <p className="canon-callout-label">An explanation, not the reference&apos;s words</p>
              <p className="canon-callout-body">
                Put plainly: Value-First means you create value and give it before you ask for anything, and the Protocol is that
                way of working written so your AI can follow it too.
              </p>
            </div>
          </>
        }
        meta={[
          { label: 'Version', value: `v${PROTOCOL_VERSION}`, emphasis: 'status' },
          { label: 'Maintained by', value: 'Value-First Team' },
          { label: 'Cite', value: 'valuecreationprotocol.com/the-protocol' },
        ]}
      >
        <div className="spec-prose spec-protocol" dangerouslySetInnerHTML={{ __html: SECTIONS_HTML }} />
      </SpecArchetype>
    </>
  );
}
