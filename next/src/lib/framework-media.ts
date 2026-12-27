/**
 * framework-media: what exists for each framework (its films, decks, episodes, shows and articles), read once a build and
 * resolved by the shared resolver in @vf/brand. Nothing about a framework is written here.
 *
 * EVERY FRAMEWORK READS HUBSPOT, through the ecosystem search's `?about=` door (@vf/site-kit), so this site holds no HubSpot
 * key. A framework page asks `aboutPages`, whose answer carries the shows, each trap's own film and the YouTube addresses. The
 * door holds no page for the three in ASKED_PLAINLY and refuses them there, so those ask `aboutWork`, which leaves the three
 * things out; none of those pages has any.
 *
 * A WHOLE ANSWER OR NO BUILD. A read that failed or is not whole stops the build, and so does a page whose films, series or
 * episodes came back empty, or that was sent one and does not draw it (`assertNothingLost`): production keeps the last good
 * deploy rather than a page whose films are quietly gone.
 */
import {
  frameworkLinkAddresses,
  frameworkParts,
  resolveFrameworkMediaFromLinks,
  type FrameworkKey,
  type FrameworkLinksRead,
  type FrameworkMedia,
} from '@vf/brand';
import { aboutPages, aboutWork } from '@vf/site-kit/search/about-work';

/**
 * ONE READ PER BUILD, NEVER LAST BUILD'S. Next keeps a build's fetches in its
 * data cache, and Vercel restores that cache into the next build, so a cached
 * answer could outlive the links it describes. The cache key carries this
 * deployment's id, so every build reads HubSpot afresh and every page in it
 * shares that one answer.
 */
const BUILD_READ = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? `local-${Date.now()}`;
const linksPromises = new Map<FrameworkKey, Promise<FrameworkLinksRead>>();

/**
 * ONE READ AT A TIME, AND A BUSY HUBSPOT WAITED OUT. /methodology asks for every framework at once, and
 * HubSpot's search answers "too many requests" when reads arrive together; the door passes that on as a 502. So this build's
 * reads queue behind each other, and a 502 is asked again up to seven times with growing pauses, near three minutes in all
 * (32 seconds was too short: three builds of 26 December 2026 stopped with HubSpot still busy). Not where the door says it read
 * HubSpot and could not see its control link, which waiting does not change. One that outlasts the waits fails the build.
 * next.config.ts gives a page the time to wait that long. Each pause runs up to a quarter longer, so two workers that were
 * refused together do not ask together again.
 *
 * THE WAITING HAPPENS INSIDE THE REQUEST. The kit keeps one answer for each address in a build, a refusal included, so asking
 * `aboutWork` again reads the same refusal back (the preview build of 1d510fb stopped on /care that way, 26 December 2026).
 * The signal keeps Next from answering a repeated request from memory while a page renders.
 */
const BUSY_WAITS_MS = [2000, 5000, 10000, 20000, 30000, 45000, 60000] as const;
let readQueue: Promise<unknown> = Promise.resolve();

const patientFetch: typeof fetch = async (input, init) => {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(input, attempt === 0 ? init : { ...init, signal: new AbortController().signal });
    const pause = BUSY_WAITS_MS[attempt];
    if (res.status !== 502 || pause === undefined) return res;
    const refusal = (await res.clone().json().catch(() => null)) as { failure?: { code?: string } } | null;
    if (refusal?.failure?.code === 'control_failed') return res;
    const wait = Math.round(pause * (1 + 0.25 * Math.random()));
    console.warn(`framework-media: HubSpot was busy (try ${attempt + 1} of ${BUSY_WAITS_MS.length + 1}); asking again in ${wait} ms`);
    await new Promise((r) => setTimeout(r, wait));
  }
};

/** The frameworks the door holds no page for. */
const ASKED_PLAINLY: ReadonlySet<FrameworkKey> = new Set<FrameworkKey>(['care', 'value-loop', 'interest-pipeline']);

async function readAbout(framework: FrameworkKey): Promise<FrameworkLinksRead> {
  const addresses = frameworkLinkAddresses(framework);
  const options = { fetch: patientFetch, init: { cache: 'force-cache', headers: { 'x-vf-build-read': BUILD_READ } } } as const;
  return ASKED_PLAINLY.has(framework) ? (await aboutWork(addresses, options)).read : aboutPages(addresses, options);
}

/** What HubSpot says is published about `framework` and its parts; throws (failing the build) on anything short of a whole read. */
function links(framework: FrameworkKey): Promise<FrameworkLinksRead> {
  let p = linksPromises.get(framework);
  if (!p) {
    const read = () => readAbout(framework);
    p = readQueue.then(read, read);
    readQueue = p.catch(() => undefined);
    linksPromises.set(framework, p);
  }
  return p;
}

/** What a page shows, by kind. */
const SHOWN = {
  'the film that opens it': (m: FrameworkMedia) => (m.film || m.firstScreen ? 1 : 0),
  'the films on its cards': (m: FrameworkMedia) => Object.values(m.items).filter((i) => i.film).length,
  series: (m: FrameworkMedia) => Object.values(m.items).flatMap((i) => i.wayIn).filter((l) => l.kind === 'show').length,
  episodes: (m: FrameworkMedia) => Object.values(m.items).flatMap((i) => i.proof).filter((l) => l.kind === 'episode').length,
} as const;

/** The kinds each page has. One of them empty is a read that lost something, never news. A page with none of them is not listed. */
const NEVER_EMPTY: Partial<Record<FrameworkKey, ReadonlyArray<keyof typeof SHOWN>>> = {
  'core-beliefs': ['the film that opens it', 'the films on its cards'],
  'complexity-traps': ['the films on its cards', 'episodes'],
  'value-realities': ['series', 'episodes'],
  'value-path': ['the film that opens it', 'the films on its cards', 'episodes'],
  'three-org-model': ['the film that opens it'],
  'unified-views': ['the film that opens it', 'the films on its cards'],
  'teach-values': ['the film that opens it', 'the films on its cards'],
  care: ['the film that opens it'],
  'value-accounting': ['the film that opens it'],
};

function assertNothingLost(framework: FrameworkKey, read: FrameworkLinksRead, media: FrameworkMedia): void {
  const lost = (NEVER_EMPTY[framework] ?? []).filter((kind) => SHOWN[kind](media) === 0).map((kind) => `${kind}: none came back`);
  for (const part of frameworkParts(framework)) {
    const item = media.items[part.name];
    for (const hit of (part.slug && read.byAddress[`term:${part.slug}`]?.hits) || []) {
      if (hit.primary && !item?.film) lost.push(`${part.name}: its film "${hit.title}" was sent and is not on its card`);
      if ((hit.kind as string) === 'show' && !item?.wayIn.some((l) => l.kind === 'show' && l.href.endsWith(`/${hit.slug}`))) {
        lost.push(`${part.name}: its series "${hit.title}" was sent and is not on its card`);
      }
    }
  }
  if (lost.length) throw new Error(`[framework-media] ${framework}: a page would lose what a visitor can watch today.\n${lost.join('\n')}`);
}

export async function frameworkMedia(framework: FrameworkKey): Promise<FrameworkMedia> {
  const read = await links(framework);
  const media = resolveFrameworkMediaFromLinks(framework, read);
  assertNothingLost(framework, read, media);
  return media;
}
