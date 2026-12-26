/** Where this site's description for AI agents is served (lib/for-agents.ts writes it). Alone, so the frame of every page can name it. */
export const FOR_AGENTS_PATH = '/for-agents.md';
/**
 * The type every `.md` file here is sent as, and the type a page's head names for it. Plain text, because Gemini's page reader
 * does not open a file sent as text/markdown and opens the same file sent as this (Lookout, 26 December 2026). On the live site
 * vercel.json sends it: the site is a static export, and Vercel types a file by its ending unless told otherwise.
 */
export const TEXT_FILE_TYPE = 'text/plain';
