/**
 * The references as plain text, one file at each reference's address with `.md` (/care.md, /value-path.md, /lexicon.md) and all
 * of them in /value-creation-protocol.md. Written at build time by lib/reference-text.ts; no other name is served here.
 */
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { referenceFiles } from '@/lib/reference-text';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [...referenceFiles().keys()].map((reference) => ({ reference }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  const text = referenceFiles().get(reference);
  if (!text) throw new Error(`No reference is written as ${reference}.`);
  return new Response(text, {
    headers: { 'Content-Type': `${TEXT_FILE_TYPE}; charset=utf-8` },
  });
}
