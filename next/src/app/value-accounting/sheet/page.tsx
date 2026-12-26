/**
 * /value-accounting/sheet — Value Accounting's printable first-entry view. See FrameworkSheetRoute. Out of the
 * sitemap and /llms.txt on purpose.
 */
import type { Metadata } from 'next';
import { frameworkClaim } from '@vf/brand';
import { FrameworkSheetRoute } from '@/components/FrameworkSheetRoute';

export const metadata: Metadata = {
  title: frameworkClaim('value-accounting').eyebrow,
  description:
    'A page to print for your book of value: the moment of value, who received it, who did the work and their own words.',
  robots: { index: false },
};

export default function ValueAccountingSheetPage() {
  return <FrameworkSheetRoute framework="value-accounting" />;
}
