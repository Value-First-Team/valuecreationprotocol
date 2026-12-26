/** /care/first-record.md — a blank CARE record a reader copies and fills in (lib/reference-text.ts). */
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { firstCareRecord } from '@/lib/reference-text';

export const dynamic = 'force-static';

export function GET() {
  return new Response(firstCareRecord(), {
    headers: { 'Content-Type': `${TEXT_FILE_TYPE}; charset=utf-8` },
  });
}
