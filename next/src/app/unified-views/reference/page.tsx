/** /unified-views/reference — the framework's full reference, whole, on the shared reader (FrameworkReferenceRoute). A thin route. */
import type { Metadata } from 'next';
import { FrameworkReferenceRoute, frameworkReferenceMetadata } from '@/components/FrameworkReferenceRoute';

const FRAMEWORK = 'unified-views' as const;

export const metadata: Metadata = frameworkReferenceMetadata(FRAMEWORK, { ogImage: '/og/og-unified-views.jpg' });

export default function Page() {
  return <FrameworkReferenceRoute framework={FRAMEWORK} />;
}
