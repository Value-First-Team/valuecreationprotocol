/**
 * VALUE-LED GROWTH, READ OUT OF ITS RECORD. Server only (build time).
 *
 * /value-led-growth draws its designed sections from the reference in the pinned canon snapshot, which is the copy of the
 * HubSpot record. Every word returned here is the record's. The whole record is at /value-led-growth/reference.
 *
 * LOUD ON PURPOSE. A part the page draws that the record no longer holds in this shape stops the build by name; it is
 * never skipped and never filled in.
 */
import { publicCanonText, renderCanonPassage, STAGED_FILES } from '@/lib/markdown';

const MASTER = STAGED_FILES.valueLedGrowthReference;

function need<T>(value: T | null | undefined, what: string): T {
  if (value === null || value === undefined || value === '') throw new Error(`value-led-growth: the record does not hold ${what}. Read the record, never fill it in.`);
  return value;
}

const flat = (s: string) => s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const paragraphs = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !/^---+$/.test(p));

/** `{heading: text}` for every heading of one level inside `text`, in order. */
function parts(text: string, level: 2 | 3): Array<{ heading: string; body: string }> {
  const mark = '#'.repeat(level);
  return text
    .split(new RegExp(`^${mark} (?=\\S)`, 'm'))
    .slice(1)
    .map((p) => {
      const nl = p.indexOf('\n');
      return { heading: p.slice(0, nl).trim(), body: p.slice(nl + 1).replace(/\n---+\s*$/, '').trim() };
    });
}

/** "**Label:** text" from one paragraph. */
const labelled = (body: string, label: string) => {
  const p = paragraphs(body).find((x) => x.startsWith(`**${label}:**`));
  return p ? flat(p.slice(label.length + 5)) : undefined;
};

export function valueLedGrowth() {
  const text = publicCanonText(MASTER).replace(/\r\n/g, '\n');
  const html = (md: string) => renderCanonPassage(md, MASTER);
  const sections = parts(text, 2);
  const section = (heading: string) => need(sections.find((s) => s.heading === heading)?.body, `the section "${heading}"`);
  const before = (body: string) => paragraphs(body.split(/^### /m)[0]);

  // What is Value-Led Growth?
  const what = paragraphs(section('What is Value-Led Growth?'));
  const askAt = what.findIndex((p) => p.startsWith('**Value-Led Growth asks:**'));
  const question = need(what[askAt]?.match(/"(.+)"/)?.[1], 'the question Value-Led Growth asks');
  const answer = need(what[askAt + 1]?.match(/^\*\*The answer: (.+?)\*\*$/)?.[1], 'its answer');

  // The Core Reframe: one table of two columns.
  const reframe = section('The Core Reframe');
  const rows = reframe.split('\n').filter((l) => l.startsWith('|')).map((l) => l.split('|').slice(1, -1).map((c) => flat(c)));
  if (rows.length < 3 || rows.some((r) => r.length !== 2)) need(null, 'the reframe as a table of two columns');

  // The components: "### 1. The Value Path (WHERE)".
  const componentsBody = section('The Components of Value-Led Growth');
  const components = parts(componentsBody, 3).map(({ heading, body }) => {
    const m = need(heading.match(/^\d+\. (.+) \(([A-Z]+)\)$/), `a component heading like "1. The Value Path (WHERE)" (read "${heading}")`);
    return { name: m[1], label: m[2], paragraphs: paragraphs(body) };
  });
  if (components.map((c) => c.label).join() !== 'WHERE,WHO,WHAT,HOW') need(null, 'its four components, Where, Who, What and How');

  // The other models: "### vs. Sales-Led Growth".
  const comparisons = parts(section('Value-Led Growth vs. Other Models'), 3).map(({ heading, body }) => {
    const model = need(heading.match(/^vs\. (.+)$/)?.[1], `a comparison heading like "vs. Sales-Led Growth" (read "${heading}")`);
    return {
      model,
      definition: need(labelled(body, model.replace(/ Growth$/, '')), `what ${model} is`),
      limitation: need(labelled(body, 'Limitation'), `the limitation of ${model}`),
      difference: need(labelled(body, 'Value-Led Difference'), `the Value-Led difference from ${model}`),
    };
  });
  if (!comparisons.length) need(null, 'the other growth models');

  /** Pairs of a bold line and the paragraph under it. */
  const pairs = (body: string, what: string) => {
    const ps = paragraphs(body);
    if (!ps.length || ps.length % 2 || ps.some((p, i) => /^\*\*[^*]+\*\*$/.test(p) !== (i % 2 === 0))) need(null, `${what} as a bold line with a paragraph under each`);
    return ps.flatMap((p, i) => (i % 2 ? [] : [{ heading: flat(p), body: flat(ps[i + 1]) }]));
  };

  const path = parts(section('The Transformation Path'), 3);
  const pathPart = (h: string) => need(path.find((p) => p.heading === h)?.body, `"${h}" in the transformation path`);

  return {
    lead: flat(need(what[0], 'an opening sentence')),
    /** What the older models ask, as written. */
    othersAskHtml: html(what.slice(1, askAt).join('\n\n')),
    question,
    answer,
    /** What the answer means, as written. */
    meansHtml: html(what.slice(askAt + 2).join('\n\n')),
    reframeIntro: flat(before(reframe)[0]),
    reframe: rows.slice(2).map(([traditional, valueLed]) => ({ traditional, valueLed })),
    componentsIntro: flat(need(before(componentsBody)[0], 'the sentence that opens the components')),
    components: components.map((c) => {
      // The Value Steward's last paragraph is set as the card's quote.
      const quote = c.label === 'HOW' ? flat(need(c.paragraphs[c.paragraphs.length - 1], "the Value Steward's last sentence")) : undefined;
      return { name: c.name, label: c.label, quote, html: html((quote ? c.paragraphs.slice(0, -1) : c.paragraphs).join('\n\n')) };
    }),
    comparisons,
    beliefs: pairs(section('What We Believe'), 'the beliefs'),
    assessmentHtml: html(pathPart('The Honest Assessment')),
    steps: pairs(pathPart('For Organizations Willing to Transform'), 'the four steps'),
    timelineHtml: html(pathPart('Timeline')),
    invitationHtml: html(section('The Invitation')),
  };
}
