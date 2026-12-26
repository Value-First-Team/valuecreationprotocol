/** /give-this-to-your-ai — the files a reader loads into their own assistant, and one question to check it worked. Baldwin's words. */
// hand-roll-exempt: prose, a list and a table in the .canon-prose vocabulary vcp-archetypes.css dresses, as /terms is; no control.
import type { Metadata } from 'next';
import { CanonArchetype } from '@/components/CanonArchetype';
import { JsonLd } from '@/components/JsonLd';
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { SITE } from '@/lib/site';

const PATH = '/give-this-to-your-ai';

export const metadata: Metadata = {
  title: 'Give this to your AI',
  description: 'Load the Value Creation Protocol into your own assistant with one file, then ask it one question to check it worked.',
  openGraph: { url: SITE.url + PATH, images: ['/og/og-default.jpg'] },
  alternates: { canonical: SITE.url + PATH },
};

/** How to load it, as the page prints it and as its data says it. */
const STEPS = [
  'Download the file.',
  "Add it to a project as a file, or attach it to a conversation. The rules are short enough to paste into your assistant's standing instructions instead.",
  'Start a new conversation in that project, or ask in the one where you attached it.',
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
          If you only take one thing, take this. New to the Protocol? Read{' '}
          <a href="/the-protocol">what the Value Creation Protocol is</a> first.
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
          The one file is long, about 45,000 words. If your assistant won&apos;t take it, load the rules and then the one
          framework you&apos;re working on.
        </p>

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
              <td>You&apos;re setting up records or software that has to follow the Protocol exactly</td>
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
