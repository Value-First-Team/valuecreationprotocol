/**
 * Machine-readable XML sitemap → /sitemap.xml (Next.js metadata route).
 *
 * DERIVED, not listed. This used to hold a hand-maintained ROUTES array, which
 * meant /sitemap.xml and /llms.txt were two indexes of the same site kept in
 * agreement by hand — and /llms.txt already derived itself from the build-time
 * route-walk. Any route added without remembering to edit this file would have
 * appeared in one index and not the other, silently. Both now come off the same
 * walk (@vf/recipes/sitemap), so a new page is indexed by existing.
 *
 * The human-readable /sitemap page excludes itself from both (it indexes the
 * others); that exclusion lives in the shared recipe, not here.
 *
 * THE GLOSSARY'S WORDS ARE ADDED FROM THEIR OWN LIST: the walk reads folders, and all of them are one folder,
 * `glossary/[slug]`. The list is the one their pages are built from, so a word is here when it has a page.
 */
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { sitemapEntries } from '@vf/recipes/sitemap';
import { WORDS, wordPath } from '@/lib/glossary';
import { SITE } from '@/lib/site';

// Required for `output: 'export'` — the sitemap route must be statically generated.
export const dynamic = 'force-static';

/** A copy of valuefirstteam.com's page: it names that page as the main one, so it leaves this sitemap (Chris, 2026-12-23). */
const COPIES = new Set<string>(['/what-is-value-first']);

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries({
    appDir: path.join(process.cwd(), 'src/app'),
    baseUrl: SITE.url,
    extraRoutes: WORDS.map(wordPath).sort(),
  }).filter((e) => !COPIES.has(new URL(e.url).pathname));
}
