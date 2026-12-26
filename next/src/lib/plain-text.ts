/**
 * A page's plain-text file, for a reader's own assistant: the link in the page's opening strip and the one in its head. Both
 * read the one list /llms.txt prints (FILE_LIST), so a page points to a file only where one is made. A full reference and its
 * page share a file, and the home page's is the whole Protocol in one.
 */
import type { Metadata } from 'next';
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { FILE_LIST, SITE } from '@/lib/site';

function plainText(path: string) {
  const href = path === '/' ? '/value-creation-protocol.md' : `${path.replace(/\/reference$/, '')}.md`;
  return FILE_LIST.find((f) => f.href === href);
}

/** The strip's row, or none where the page has no file. The Language of Value page hands over its file itself. */
export function plainTextRow(path: string): { label: string; value: string; href: string }[] {
  const file = path === '/language-of-value' ? undefined : plainText(path);
  return file ? [{ label: 'For your AI', value: `The full ${file.name} reference, as a text file`, href: file.href }] : [];
}

/** A page's own address and, where it has one, its plain-text file, for the head. A page with no file stops the build. */
export function addressesOf(path: string): Metadata['alternates'] {
  const file = plainText(path);
  if (!file) throw new Error(`${path} has no plain-text file in FILE_LIST (lib/site.ts).`);
  return { canonical: SITE.url + path, types: { [TEXT_FILE_TYPE]: [{ url: SITE.url + file.href, title: `${file.name}: plain text` }] } };
}
