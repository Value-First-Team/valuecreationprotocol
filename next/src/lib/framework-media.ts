/**
 * framework-media: what exists for each framework (its films, decks, episodes, shows and articles), read once a build and
 * resolved by the shared resolver in @vf/brand. Nothing about a framework is written here.
 *
 * EVERY FRAMEWORK READS HUBSPOT, through the ecosystem search's `?about=` door (`aboutWork` in @vf/site-kit), so this site holds
 * no HubSpot key. The first seven moved in November 2026; the rest moved with the Sanity read taken out. A read that failed or
 * is not whole FAILS THE BUILD: production keeps the last good deploy rather than a page whose films are quietly gone.
 */
import {
  frameworkLinkAddresses,
  resolveFrameworkMediaFromLinks,
  type FrameworkKey,
  type FrameworkMedia,
} from '@vf/brand';
import { aboutWork, AboutWorkError, type AboutRead } from '@vf/site-kit/search/about-work';

/**
 * ONE READ PER BUILD, NEVER LAST BUILD'S. Next keeps a build's fetches in its
 * data cache, and Vercel restores that cache into the next build, so a cached
 * answer could outlive the links it describes. The cache key carries this
 * deployment's id, so every build reads HubSpot afresh and every page in it
 * shares that one answer.
 */
const BUILD_READ = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? `local-${Date.now()}`;
const linksPromises = new Map<FrameworkKey, Promise<AboutRead>>();

/**
 * ONE READ AT A TIME, AND A RATE LIMIT WAITED OUT. The home page and /methodology ask for
 * every framework at once, so five frameworks on HubSpot meant five door reads in flight
 * together, about thirty addresses, and HubSpot's search answered "too many requests":
 * the door passed that on (502, `rate_limited`) and the build stopped (2026-11-25,
 * dpl_Fn1mr2zwebSeSHKFHjSYpVE2vyhz). So this build's reads queue behind each other, and a
 * read the door answers `rate_limited` is asked again after a pause, three more times at
 * most. Nothing else is retried: a refused, blind or partial read still fails the build at
 * once, and a rate limit that outlasts the retries fails it too. The door never stores a
 * 502 (`no-store`) and Next keeps only a 200, so each retry is a fresh read.
 */
const RATE_LIMIT_WAITS_MS = [2000, 5000, 10000] as const;
let readQueue: Promise<unknown> = Promise.resolve();

async function readAbout(framework: FrameworkKey): Promise<AboutRead> {
  for (let attempt = 0; ; attempt++) {
    try {
      const work = await aboutWork(frameworkLinkAddresses(framework), {
        init: { cache: 'force-cache', headers: { 'x-vf-build-read': BUILD_READ } },
      });
      return work.read;
    } catch (e) {
      const wait = RATE_LIMIT_WAITS_MS[attempt];
      if (!(e instanceof AboutWorkError) || e.code !== 'rate_limited' || wait === undefined) throw e;
      console.warn(`framework-media: the door answered rate_limited for ${framework}; asking again in ${wait} ms`);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
}

/** What HubSpot says is published about `framework` and its parts; throws (failing the build) on anything short of a whole read. */
function links(framework: FrameworkKey): Promise<AboutRead> {
  let p = linksPromises.get(framework);
  if (!p) {
    const read = () => readAbout(framework);
    p = readQueue.then(read, read);
    readQueue = p.catch(() => undefined);
    linksPromises.set(framework, p);
  }
  return p;
}

export async function frameworkMedia(framework: FrameworkKey): Promise<FrameworkMedia> {
  return resolveFrameworkMediaFromLinks(framework, await links(framework));
}
