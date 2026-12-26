/** /value-path/reference — the framework's full reference, whole, on the shared reader (FrameworkReferenceRoute). A thin route. */
import type { Metadata } from 'next';
import { FrameworkReferenceRoute, frameworkReferenceMetadata } from '@/components/FrameworkReferenceRoute';

const FRAMEWORK = 'value-path' as const;

export const metadata: Metadata = frameworkReferenceMetadata(FRAMEWORK, { ogImage: '/og/og-value-path.jpg' });

export default function Page() {
  return <FrameworkReferenceRoute framework={FRAMEWORK} />;
}
