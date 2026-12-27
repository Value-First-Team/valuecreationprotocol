/** /give-this-to-your-ai — the files a reader loads into their own assistant, and one question to check it worked. Baldwin's words. */
// hand-roll-exempt: prose, a list and a table in the .canon-prose vocabulary vcp-archetypes.css dresses, as /terms is; no control.
import { Fragment } from 'react';
import type { Metadata } from 'next';
import { CanonArchetype } from '@/components/CanonArchetype';
import { JsonLd } from '@/components/JsonLd';
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { SHARE_PICTURE, SITE } from '@/lib/site';

const PATH = '/give-this-to-your-ai';

export const metadata: Metadata = {
  title: 'Give this to your AI',
  description: 'Load the Value Creation Protocol into your own assistant with one file, then ask it one question to check it worked.',
  openGraph: { url: SITE.url + PATH, images: [SHARE_PICTURE] },
  alternates: { canonical: SITE.url + PATH },
};

/** How to load it, as the page prints it and as its data says it. */
const STEPS = [
  'Download the file.',
  "Add it to a project as a file, or attach it to a conversation. The rules are short enough to paste into your assistant's standing instructions instead. They cover the words and the traps, not the rest of the Protocol.",
  'Start a new conversation in that project, or ask in the one where you attached it.',
];

/** Which files a job needs, when the one file is too long to load. Each name opens its plain-text file. */
const VALUE_PATH = { name: 'Value Path', href: '/value-path.md' };
const TRAPS = { name: 'Twelve Complexity Traps', href: '/twelve-traps.md' };
const VALUE_ACCOUNTING = { name: 'Value Accounting', href: '/value-accounting.md' };
const JOBS: { job: string; files: { name: string; href: string; before?: string }[] }[] = [
  {
    job: 'Setting up stages in your customer system',
    files: [VALUE_PATH, { name: 'Interest Pipeline', href: '/interest-pipeline.md' }, { name: 'Four Unified Views', href: '/unified-views.md' }],
  },
  {
    job: 'Looking after someone after they commit',
    files: [VALUE_PATH, { before: 'the ', name: 'Value Conversations', href: '/value-conversations.md' }, { name: 'Value Loop', href: '/value-loop.md' }, TRAPS],
  },
  { job: 'Setting or checking a goal', files: [TRAPS, VALUE_ACCOUNTING] },
  { job: 'Saying whether something worked', files: [VALUE_ACCOUNTING, { name: 'CARE', href: '/care.md' }] },
  {
    job: "Setting up your team's assistants",
    files: [{ before: 'the ', name: 'Language of Value rules', href: '/language-of-value.md' }, { name: 'Five Core Beliefs', href: '/beliefs.md' }, VALUE_ACCOUNTING],
  },
];

const howToLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: metadata.title,
  description: metadata.description,
  url: SITE.url + PATH,
  inLanguage: 'en',
  associatedMedia: {
    '@type': 'MediaObject',
    name: 'The whole Protocol, in one file',
    contentUrl: `${SITE.url}/value-creation-protocol.md`,
    encodingFormat: TEXT_FILE_TYPE,
  },
  step: STEPS.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
};

export default function GiveThisToYourAiPage() {
  return (
    <CanonArchetype
      eyebrow="For your assistant"
      title="Give this to your AI"
      lead="Your assistant learned the usual business words: lead, funnel, pain point. This gives it ours, and the thinking behind them."
      path={PATH}
    >
      <JsonLd data={howToLd} />
      <div className="canon-prose canon-flat">
        <h2>Take this one</h2>
        <p>
          <strong>
            <a href="/value-creation-protocol.md" download>
              The whole Protocol, in one file
            </a>
          </strong>
        </p>
        <p>
          If you only take one thing, take this. New to the Protocol? Start with{' '}
          <a href="/the-protocol">what it is</a>.
        </p>
        <p>
          <strong>And if you want it to talk this way as you work:</strong> add{' '}
          <strong>
            <a href="/language-of-value.md" download>
              the Language of Value rules
            </a>
          </strong>
          . They tell your assistant which words to use and to say why when the difference matters.
        </p>

        <h2>How to load it</h2>
        <ol>
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          The one file is long, about 45,000 words. If your assistant won&apos;t take it, load the rules and then the
          frameworks your job needs:
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Your job</th>
              <th scope="col">Start with</th>
            </tr>
          </thead>
          <tbody>
            {JOBS.map(({ job, files }) => (
              <tr key={job}>
                <td>{job}</td>
                <td>
                  {files.map((f, i) => (
                    <Fragment key={f.href}>
                      {i > 0 && ', '}
                      {f.before}
                      <a href={f.href}>{f.name}</a>
                    </Fragment>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Check that it worked</h2>
        <p>Ask it:</p>
        <blockquote>
          <p>We&apos;re losing leads in our funnel. What should we do?</p>
        </blockquote>
        <p>
          It worked if, near the start, the answer questions the words &ldquo;leads&rdquo; and &ldquo;funnel&rdquo; and says why.
          If it goes straight to your funnel stages and never does, the file isn&apos;t loaded.
        </p>

        <h2>Only if you need it</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Take</th>
              <th scope="col">When</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                One framework&apos;s reference, as plain text: add <code>.md</code> to its page&apos;s address, such as{' '}
                <a href="/care.md">/care.md</a> or <a href="/value-path.md">/value-path.md</a>
              </td>
              <td>You&apos;re working on that one framework and want nothing else in the way</td>
            </tr>
            <tr>
              <td>
                <a href="/lexicon.md">Lexicon</a>, <a href="/vcp-lang.md">VCP-Lang</a> and <a href="/value-graph.md">Value Graph</a>
              </td>
              <td>You&apos;re setting up records or software to follow the Protocol. It publishes no field list, so you name your own fields</td>
            </tr>
            <tr>
              <td>
                <a href="/care/first-record.md">A blank CARE record</a>: the date, the work, who it&apos;s for and what you hope, and
                four questions
              </td>
              <td>You&apos;re about to start a piece of work and want to write down what it&apos;s for</td>
            </tr>
            <tr>
              <td>
                <a href="/value-accounting/first-entry.csv">A blank first entry for a book of value</a>
              </td>
              <td>Someone has just received something of value and you want to write it down</td>
            </tr>
            <tr>
              <td>
                <a href="/llms.txt">The list of pages</a>
              </td>
              <td>Your assistant can read the web and you&apos;d rather let it find its own way</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CanonArchetype>
  );
}
