/** /care/first-record.md — a blank CARE record a reader copies and fills in (lib/reference-text.ts). */
import { firstCareRecord } from '@/lib/reference-text';

export const dynamic = 'force-static';

export function GET() {
  return new Response(firstCareRecord(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
