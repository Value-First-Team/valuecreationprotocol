/** /beliefs/reference — the framework's full reference, whole, on the shared reader (FrameworkReferenceRoute). A thin route. */
import type { Metadata } from 'next';
import { FrameworkReferenceRoute, frameworkReferenceMetadata } from '@/components/FrameworkReferenceRoute';

const FRAMEWORK = 'core-beliefs' as const;

export const metadata: Metadata = frameworkReferenceMetadata(FRAMEWORK, { ogImage: '/og/og-beliefs.jpg' });

export default function Page() {
  return <FrameworkReferenceRoute framework={FRAMEWORK} />;
}
