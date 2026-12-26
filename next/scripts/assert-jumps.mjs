/**
 * Every in-site link with a "#" lands on an id that exists. Runs after `next build`, over the finished pages in out/, and
 * stops the build on one that does not: seven stage links on /value-led-growth went to /value-path#stage-audience-value and
 * its like, where the page's ids are stage-audience and so on (Mirror, 26 December 2026). A browser opens the page and says
 * nothing.
 *
 * Read: the links on every page, in every text file, and the forwards in vercel.json. A link to a page the build does not
 * hold is a failure too, unless vercel.json forwards it.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const OUT = 'out';
const SITE = 'https://valuecreationprotocol.com';
const words = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const files = readdirSync(OUT, { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => statSync(path.join(OUT, f)).isFile());
const html = files.filter((f) => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f));
const read = (f) => readFileSync(path.join(OUT, f), 'utf8');

const ids = new Map();
const links = [];
for (const f of html) {
  const page = f === 'index.html' ? '/' : `/${f.slice(0, -5)}`;
  const markup = read(f).replace(/<script[\s\S]*?<\/script>/g, '');
  ids.set(page, new Set([...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => words(m[1]))));
  for (const m of markup.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) links.push({ from: page, href: words(m[1]) });
}
for (const f of files.filter((x) => /\.(md|txt)$/.test(x) && !html.includes(x.replace(/\.txt$/, '.html')))) {
  for (const m of read(f).matchAll(/https:\/\/valuecreationprotocol\.com[^\s)>"\]]*/g)) links.push({ from: `/${f}`, href: m[0].replace(/[.,;:]+$/, '') });
}
const { redirects = [] } = JSON.parse(readFileSync('vercel.json', 'utf8'));
for (const r of redirects) if (/^\/[^:*]*$/.test(r.destination)) links.push({ from: 'vercel.json', href: r.destination });
const forwarded = new Set(redirects.map((r) => r.source));

const broken = new Map();
let jumps = 0;
for (const { from, href } of links) {
  const local = href.startsWith(SITE) ? href.slice(SITE.length) || '/' : href;
  if (!/^[/#]/.test(local) || local.startsWith('//')) continue;
  const [address, jump] = local.split('#');
  const page = address === '' ? from : address.split('?')[0].replace(/(.)\/$/, '$1');
  const say = (why) => broken.set(`${local} (${why})`, [...(broken.get(`${local} (${why})`) ?? []), from]);
  if (!ids.has(page)) {
    if (!existsSync(path.join(OUT, page)) && !forwarded.has(page)) say('no such page');
    continue;
  }
  if (!jump) continue;
  jumps++;
  if (!ids.get(page).has(decodeURIComponent(jump))) say('no such place on the page');
}
if (!jumps) throw new Error('[assert-jumps] no link with a "#" was found; the check is reading nothing.');
if (broken.size) {
  console.error(`[assert-jumps] ${broken.size} link(s) go nowhere:\n${[...broken].map(([k, v]) => `  ${k} on ${[...new Set(v)].slice(0, 4).join(', ')}`).join('\n')}`);
  process.exit(1);
}
console.log(`[assert-jumps] ${jumps} jumps on ${ids.size} pages, all land.`);
