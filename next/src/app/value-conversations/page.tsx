/**
 * /value-conversations — the Value Conversations' reference, printed whole on one page (Chris, 26 December 2026: "publish the
 * full Value Conversations reference"), as /lexicon and /vcp-lang print theirs. No card family stands behind it, so there is no
 * `/reference` under it: this page is the reference.
 *
 * Every word comes from the pinned canon snapshot with its team-only parts left out (lib/markdown.ts). The reference's own
 * opening stands under the title, and the body carries on from its first rule, so nothing prints twice.
 */
// hand-roll-exempt: the body mount — canon HTML in the site's canon-prose class inside the shared CanonArchetype shell, as
// /hubspot-cvp renders its reference; no control.
import type { Metadata } from 'next';
import { SHARE_PICTURE, SITE } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { CanonArchetype } from '@/components/CanonArchetype';
import { canonReferenceOpening, renderCanonReference, STAGED_FILES } from '@/lib/markdown';
import { dayMonthYear } from '@/lib/stack-layers';

const PATH = '/value-conversations';

export const metadata: Metadata = {
  title: 'The Value Conversations',
  description: 'The Value Conversations are the conversations a business has with a person across the whole Value Path, laid out by its eight stages.',
  openGraph: { url: SITE.url + PATH, images: [SHARE_PICTURE] },
  alternates: addressesOf(PATH),
};

export default function ValueConversationsPage() {
  const reference = renderCanonReference(STAGED_FILES.valueConversations);
  const { paragraphs } = canonReferenceOpening(STAGED_FILES.valueConversations);
  const rule = reference.html.indexOf('<hr>');
  if (rule < 0) throw new Error(`${PATH}: the reference has no rule after its opening.`);

  return (
    <CanonArchetype
      eyebrow="Value-First framework"
      title="The Value Conversations"
      lead={paragraphs}
      path={PATH}
      specMeta={[
        { label: 'Status', value: `v${reference.version} · canonical` },
        { label: 'Confirmed', value: dayMonthYear(reference.confirmed) },
        { label: 'Cite', value: 'valuecreationprotocol.com/value-conversations' },
      ]}
    >
      <section className="canon-prose canon-flat" dangerouslySetInnerHTML={{ __html: reference.html.slice(rule + '<hr>'.length) }} />
    </CanonArchetype>
  );
}
