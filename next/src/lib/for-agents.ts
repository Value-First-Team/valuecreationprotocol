/**
 * THIS SITE, DESCRIBED FOR AN AI AGENT: written by @vf/site-kit's shared part, served at /for-agents.md to read and at
 * /.well-known/api-catalog, where agents look first. /llms.txt carries the same rules.
 *
 * This site sells nothing and books nothing, so there is no price and no request here. The words are Baldwin's (26 December
 * 2026): the Protocol's definition, what the site is for as Chris confirmed it, and what /terms allows. What an agent may not do
 * is the kit's, the same on every Value-First site. For help putting the protocol to work it sends an agent to
 * valuefirstteam.com's own description, which holds the offers and prices.
 */
import { agentDescription } from '@vf/site-kit/agent-description';
import { FOR_AGENTS_PATH } from '@/lib/agent-paths';
import { FILE_LIST, PROTOCOL_VERSION, SITE } from '@/lib/site';

export const describeForAgents = () =>
  agentDescription({
    site: null,
    origin: SITE.url,
    name: SITE.name,
    who: 'The Value Creation Protocol (VCP) is the protocol identity of the Value-First methodology — the methodology expressed in a form that machine systems can parse, declare, and execute without regressing to industrial-age defaults. valuecreationprotocol.com is where the Value Creation Protocol is published, whole and current, so that a person can read it and cite it, and their AI can load it, without hiring us.',
    start: {
      text: "Open the framework the person's question is about. Its page names every part, with its version. Each framework also has a plain-text file at its page's address with .md on the end.",
      url: `${SITE.url}/methodology`,
      details: [
        `To cite it: name the Value Creation Protocol, link to the page, and give the version and the date you read it. The protocol is at version ${PROTOCOL_VERSION}, and each reference has a version of its own.`,
        "The protocol's content is open. The Value-First Team and Value Creation Protocol names and marks stay the company's.",
        `Nothing is sold or booked here. If the person wants help putting it to work, Value-First Team says what it offers, what each offer costs and how to start at ${SITE.implementer.url}/for-agents.md.`,
      ],
    },
    may: ["Quote it, cite it, teach it, build on it and use it in the person's own work or their clients' work. No permission is needed."],
    more: [
      ...FILE_LIST.map((f) => ({ label: /^(A blank|The whole) /.test(f.name) ? f.name : `${f.name}: plain text`, url: SITE.url + f.href })),
      { label: 'Every term, defined', url: `${SITE.url}/glossary` },
      { label: 'Every page on this site', url: `${SITE.url}/llms.txt` },
      { label: 'Ways to take part, and how to send a correction', url: `${SITE.url}/engagement` },
      { label: 'What you may do with the protocol', url: `${SITE.url}/terms` },
      { label: 'What this site does with what someone types', url: `${SITE.url}/privacy` },
    ],
    paths: { page: FOR_AGENTS_PATH },
  });
