/** /interest-pipeline/reference — the framework's full reference, whole, on the shared reader (FrameworkReferenceRoute). A thin route. */
import type { Metadata } from 'next';
import { FrameworkReferenceRoute, frameworkReferenceMetadata } from '@/components/FrameworkReferenceRoute';

const FRAMEWORK = 'interest-pipeline' as const;

export const metadata: Metadata = frameworkReferenceMetadata(FRAMEWORK);

export default function Page() {
  return <FrameworkReferenceRoute framework={FRAMEWORK} />;
}
