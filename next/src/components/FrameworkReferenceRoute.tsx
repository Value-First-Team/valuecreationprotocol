/**
 * FrameworkReferenceRoute — a framework's full reference, whole, on this property's canon frame (2026-11-20).
 *
 * The body is @vf/site-kit's shared reader, `FrameworkReferenceBody` (0.256.0): what @vf/brand 0.220.0 generated
 * from canon, with HELD and HELD-LINES ranges, ABOUT-US sections, PAGE-ONLY blocks and EVERY HTML comment left
 * out, and the way back to the framework page. It is never this site's own markdown path (`renderStagedMarkdown`,
 * `marked`), which passes HTML comments through, so held text and every comment would reach the page and its
 * source (Lathe's requirement, the hard line in Motif's handoff). What this property adds is only its frame:
 * the canon hero (the family's eyebrow, the document's own title) and the citation rows the kit composes
 * (version and effective date, and the address to cite). No "Status" and no "Verified" row.
 *
 * All twelve frameworks print here (25 December 2026); TEACH moved over from a reader of its own.
 */
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import type { Metadata } from 'next';
import { frameworkClaim, type FrameworkKey } from '@vf/brand';
import { FRAMEWORK_PATHS, FrameworkReferenceBody, frameworkReference, frameworkReferenceSpec } from '@vf/site-kit/framework';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { SHARE_PICTURE, SITE } from '@/lib/site';
import { addressesOf } from '@/lib/plain-text';
import { CanonArchetype } from '@/components/CanonArchetype';
import { withValueConversationsLink } from '@/lib/markdown';

function referenceOf(framework: FrameworkKey) {
  const ref = frameworkReference(framework);
  // A route exists only for a family the package carries a reference for; anything else is a build error, never
  // an empty page.
  if (!ref) throw new Error(`@vf/brand carries no reference for "${framework}"; this route has nothing to render.`);
  return ref;
}

/** Where each framework's full reference is printed: its page's address and "/reference". */
export const FRAMEWORK_REFERENCE_PATHS = Object.fromEntries(
  Object.entries(FRAMEWORK_PATHS).map(([key, path]) => [key, `${path}/reference`]),
) as Record<FrameworkKey, string>;

/** `ogImage`: a family whose reference already had a share card of its own keeps it; the rest take the default. */
export function frameworkReferenceMetadata(framework: FrameworkKey, opts: { ogImage?: string } = {}): Metadata {
  const ref = referenceOf(framework);
  if (ref.path !== FRAMEWORK_REFERENCE_PATHS[framework]) throw new Error(`@vf/brand serves ${framework}'s reference at ${ref.path}, not ${FRAMEWORK_REFERENCE_PATHS[framework]}.`);
  return {
    title: `${ref.title}: full reference`,
    description: PAGE_DESCRIPTIONS[ref.path],
    openGraph: { url: SITE.url + ref.path, images: [opts.ogImage ?? SHARE_PICTURE] },
    alternates: addressesOf(ref.path),
  };
}

/**
 * The Value Path's reference with its one link of this site's: "The Value Conversations" opens their page (Oracle, 26 December
 * 2026). The kit's reader is handed the framework and mounts the body itself, so the link goes into the body it returned; every
 * other part of it is as the kit drew it. No body to put it in stops the build.
 */
function valuePathBody(): ReactNode {
  const drawn = FrameworkReferenceBody({ framework: 'value-path' }) as ReactElement<{ children: ReactNode[] }>;
  let placed = 0;
  const children = drawn.props.children.map((child, key) => {
    if (!isValidElement<{ 'data-vf-reference-body'?: string; dangerouslySetInnerHTML?: { __html: string } }>(child)) return child;
    const html = child.props.dangerouslySetInnerHTML?.__html;
    if (child.props['data-vf-reference-body'] === undefined || html === undefined) return cloneElement(child, { key });
    placed++;
    return cloneElement(child, { key, dangerouslySetInnerHTML: { __html: withValueConversationsLink(html) } });
  });
  if (placed !== 1) throw new Error("/value-path/reference: the kit's reader no longer mounts one body to place the link in.");
  return children;
}

export function FrameworkReferenceRoute({ framework }: { framework: FrameworkKey }) {
  const ref = referenceOf(framework);
  return (
    <CanonArchetype
      eyebrow={frameworkClaim(framework).eyebrow}
      title={ref.title}
      path={ref.path}
      specMeta={frameworkReferenceSpec(framework, SITE.url)}
    >
      {framework === 'value-path' ? valuePathBody() : <FrameworkReferenceBody framework={framework} />}
    </CanonArchetype>
  );
}
