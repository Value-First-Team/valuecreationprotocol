/**
 * /llms.txt — markdown index of this site for LLM / agent consumers
 * (llmstxt.org). Built from the same build-time route-walk as /sitemap
 * (@vf/recipes/sitemap llmsTxt). force-static so it prerenders during the build
 * (where src/app exists) and serves as a static text file.
 */
import path from 'node:path';
import { llmsTxt } from '@vf/recipes/sitemap';
import { CANON_PAGE_FAMILIES } from '@vf/brand';
import { agentRulesMarkdown } from '@vf/site-kit/agent-description';
import { frameworkReferenceRecords } from '@vf/site-kit/framework';
import { FOR_AGENTS_PATH } from '@/lib/agent-paths';
import { describeForAgents } from '@/lib/for-agents';
import { PAGE_DESCRIPTIONS } from '@/lib/page-descriptions';
import { FILE_LIST, METHODOLOGY_PAGES, SITE } from '@/lib/site';

export const dynamic = 'force-static';

/**
 * A framework page's title is its family's name, read from the same list /sitemap and the hub read (METHODOLOGY_PAGES,
 * from @vf/brand). Its metadata is a call (`frameworkMetadata`), which the route walk cannot read, so without this the
 * walk title-cases the path: "Care" for CARE, "Teach" for the TEACH Values (build 8, 2026-11-13). Only the families:
 * every other page's metadata is static and the walk reads its own title.
 */
const FAMILIES: readonly string[] = CANON_PAGE_FAMILIES;
/**
 * A framework's reference page takes the reference's own title for the same reason: its metadata is a call too
 * (`frameworkReferenceMetadata`), so the walk would print "Reference" (2026-11-24, when /value-loop/reference moved
 * onto the shared reader and would otherwise have lost its title here).
 */
const TITLES: Record<string, string> = Object.fromEntries([
  ...METHODOLOGY_PAGES.filter((p) => FAMILIES.includes(p.key)).map((p) => [p.href, p.name]),
  ...frameworkReferenceRecords().map((r) => [r.path, `${r.title}: full reference`]),
  ['/what-is-value-first', 'What Is Value-First?'],
]);

/** Value-Led Growth's is its record's opening sentence, as its page's search description is. */
const DESCRIPTIONS: Record<string, string> = {
  ...PAGE_DESCRIPTIONS,
  '/value-led-growth': METHODOLOGY_PAGES.find((p) => p.key === 'value-led-growth')!.line,
};

/** Each page this list names by its own description, from the one table its search description uses; a page left without one stops the build. */
function describe(body: string): string {
  const seen = new Set<string>();
  const out = body.replace(/^- \[([^\]]+)\]\(https:\/\/valuecreationprotocol\.com([^)]*)\)(.*)$/gm, (line, title: string, page: string, own: string) => {
    // The files for an assistant say what they are by name.
    if (/\.\w+$/.test(page)) return line;
    seen.add(page);
    const words = DESCRIPTIONS[page];
    if (!words && !own) throw new Error(`/llms.txt: ${page} has no description. Add its words to lib/page-descriptions.ts.`);
    return words ? `- [${title}](${SITE.url}${page}): ${words}` : line;
  });
  const lost = Object.keys(DESCRIPTIONS).find((p) => !seen.has(p));
  if (lost) throw new Error(`/llms.txt: lib/page-descriptions.ts describes ${lost}, which is not in the list.`);
  return out;
}

export function GET() {
  const body = llmsTxt({
    appDir: path.join(process.cwd(), 'src/app'),
    baseUrl: 'https://valuecreationprotocol.com',
    siteName: 'Value Creation Protocol',
    titles: TITLES,
    sections: [
      {
        heading: 'For AI agents',
        body: `Who this site is for, how to start and how to cite it: ${SITE.url}${FOR_AGENTS_PATH}\n\n${agentRulesMarkdown(3, describeForAgents().may)}`,
        placement: 'before-routes',
      },
      { heading: 'Files for your AI', body: FILE_LIST.map((f) => `- [${f.name}](${SITE.url}${f.href})`).join('\n'), placement: 'before-routes' },
    ],
  });
  return new Response(describe(body), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
