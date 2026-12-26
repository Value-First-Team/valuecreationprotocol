/**
 * THIS SITE, DESCRIBED FOR AN AI AGENT: written by @vf/site-kit's shared part, served at /for-agents.md to read and at
 * /.well-known/api-catalog, where agents look first. /llms.txt carries the same rules.
 *
 * This site sells nothing and books nothing, so there is no price and no request here. Its words are the ones /terms and
 * /engagement publish; what an agent may not do is the kit's, the same on every Value-First site. For help putting the protocol
 * to work it sends an agent to valuefirstteam.com's own description, which holds the offers and prices.
 */
import { agentDescription } from '@vf/site-kit/agent-description';
import { FOR_AGENTS_PATH } from '@/lib/agent-paths';
import { FILE_LIST, PROTOCOL_VERSION, SITE } from '@/lib/site';

export const describeForAgents = () =>
  agentDescription({
    site: null,
    origin: SITE.url,
    name: SITE.name,
    who: `The Value Creation Protocol is ${SITE.description.replace(/^An/, 'an')} Anyone may read, cite and use it.`,
    start: {
      text: "Open the framework the person's question is about. Its page names every part, with its version. Its plain-text file is at the same address with .md on the end.",
      url: `${SITE.url}/methodology`,
      details: [
        `To cite it: name the Value Creation Protocol, link to the page, and give the version and the date you read it. The protocol is at version ${PROTOCOL_VERSION}, and each reference has a version of its own.`,
        `Nothing is sold or booked here. If the person wants help putting it to work, Value-First Team says what it offers, what each offer costs and how to start at ${SITE.implementer.url}/for-agents.md.`,
      ],
    },
    may: ["Use the protocol in the person's own work or their clients' work, teach it and build on it. No permission is needed."],
    more: [
      ...FILE_LIST.map((f) => ({ label: f.name, url: SITE.url + f.href })),
      { label: 'Every term, defined', url: `${SITE.url}/glossary` },
      { label: 'Every page on this site', url: `${SITE.url}/llms.txt` },
      { label: 'What you may do with the protocol', url: `${SITE.url}/terms` },
      { label: 'What this site does with what someone types', url: `${SITE.url}/privacy` },
    ],
    paths: { page: FOR_AGENTS_PATH },
  });
