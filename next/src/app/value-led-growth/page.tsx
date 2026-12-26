/**
 * /value-led-growth — Value-Led Growth in this page's own designed sections, every word of the framework read from its
 * record through lib/value-led-growth.ts. Section names are the page's; the whole record is at /value-led-growth/reference.
 * .vlg-* styling lives in vcp-archetypes.css.
 */
// hand-roll-exempt: the raw tags are the .canon-* and .vlg-* vocabulary vcp-archetypes.css dresses, as this page has
// always drawn them. The words now come from the record; the layout is unchanged.
import type { Metadata } from 'next';
import { THREE_ORGS, UNIFIED_VIEWS, VALUE_PATH_STAGES } from '@vf/brand';
import { SITE } from '@/lib/site';
import { CanonArchetype } from '@/components/CanonArchetype';
import { renderCanonReference, STAGED_FILES } from '@/lib/markdown';
import { dayMonthYear } from '@/lib/stack-layers';
import { valueLedGrowth } from '@/lib/value-led-growth';

const PATH = '/value-led-growth';

export const metadata: Metadata = {
  title: 'Value-Led Growth',
  description:
    'The growth framework an AI-native organization adopts. Growth as the natural consequence of value created across mutual stakeholders. Paired operationally with the Value Path.',
  openGraph: { url: SITE.url + PATH, images: ['/og/og-value-led-growth.jpg'] },
  alternates: { canonical: SITE.url + PATH },
};

/** The names a component lists, each with the place on its own page that explains it. */
const PLACES: Record<string, readonly { name: string; href: string }[]> = {
  WHERE: VALUE_PATH_STAGES.map((s) => ({ name: s.name, href: `/value-path#stage-${s.slug}` })),
  WHO: THREE_ORGS.map((o) => ({ name: o.name, href: `/three-orgs#org-${o.id}` })),
  WHAT: UNIFIED_VIEWS.map((v) => ({ name: v.name, href: `/unified-views#view-${v.order}` })),
};

/** The record's own list with each bold name linked; a name the record no longer lists stops the build. */
function withPlaces(label: string, html: string): string {
  return (PLACES[label] ?? []).reduce((out, { name, href }) => {
    const bold = `<strong>${name}</strong>`;
    if (!out.includes(bold)) throw new Error(`${PATH}: the record's ${label} component does not list "${name}".`);
    return out.replace(bold, `<a href="${href}">${bold}</a>`);
  }, html);
}

export default function ValueLedGrowthPage() {
  const reference = renderCanonReference(STAGED_FILES.valueLedGrowthReference);
  const vlg = valueLedGrowth();

  return (
    <CanonArchetype
      eyebrow="Value-Led Growth"
      title="What drives growth, not which team drives growth."
      lead={vlg.lead}
      path={PATH}
      specMeta={[
        { label: 'Status', value: `v${reference.version} · canonical` },
        { label: 'Confirmed', value: dayMonthYear(reference.confirmed) },
        { label: 'Cite', value: 'valuecreationprotocol.com/value-led-growth' },
        { label: 'Reference', value: 'Value-Led Growth: full reference', href: `${PATH}/reference` },
      ]}
    >
      <div className="canon-callout">
        <p className="canon-callout-label">Two reads of the same idea</p>
        <p className="canon-callout-body">
          This page is the operating canon — declarative and addressable. For the long-form manifesto
          treatment, see <a href="/manifestos/value-led-growth">Value-Led Growth manifesto</a>.
        </p>
      </div>

      <section className="canon-prose" dangerouslySetInnerHTML={{ __html: vlg.othersAskHtml }} />
      <section className="vlg-qa">
        <p className="vlg-qa-question">{vlg.question}</p>
        <p className="vlg-qa-answer">{vlg.answer}</p>
      </section>
      <section className="canon-prose" dangerouslySetInnerHTML={{ __html: vlg.meansHtml }} />

      {/* THE REFRAME */}
      <p className="canon-section-label">The reframe</p>
      <h2 className="canon-section-sub">Traditional thinking → Value-Led thinking.</h2>
      <p className="canon-section-note">{vlg.reframeIntro}</p>
      <ol className="vlg-reframe-list">
        {vlg.reframe.map((p, i) => (
          <li className="vlg-reframe-row" key={p.traditional}>
            <span className="vlg-reframe-num">{String(i + 1).padStart(2, '0')}</span>
            <div className="vlg-reframe-cols">
              <div className="vlg-reframe-col">
                <p className="vlg-reframe-col-label">Traditional</p>
                <p className="vlg-reframe-col-body">{p.traditional}</p>
              </div>
              <div className="vlg-reframe-arrow" aria-hidden="true">
                →
              </div>
              <div className="vlg-reframe-col vlg-reframe-col-valueled">
                <p className="vlg-reframe-col-label">Value-Led</p>
                <p className="vlg-reframe-col-body">{p.valueLed}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* THE FOUR COMPONENTS (Chris, 2026-11-25, "Components (Recommended)") */}
      <p className="canon-section-label">The components</p>
      <h2 className="canon-section-sub">Where · Who · What · How.</h2>
      <p className="canon-section-note">{vlg.componentsIntro}</p>
      <ol className="canon-records">
        {vlg.components.map((c) => (
          <li className="canon-record" id={c.label.toLowerCase()} key={c.label}>
            <p className="canon-record-eyebrow">{c.label}</p>
            <h3 className="canon-record-title">{c.name}</h3>
            <div className="canon-prose" dangerouslySetInnerHTML={{ __html: withPlaces(c.label, c.html) }} />
            {c.quote && <p className="canon-record-mantra">&ldquo;{c.quote.replace(/"([^"]+)"/g, '‘$1’')}&rdquo;</p>}
          </li>
        ))}
      </ol>

      {/* THE OTHER MODELS */}
      <p className="canon-section-label">In context</p>
      <h2 className="canon-section-sub">How Value-Led Growth relates to other models.</h2>
      <p className="canon-section-note">
        Sales-Led, Product-Led, Marketing-Led, Community-Led — each names a real motion. Value-Led
        Growth doesn&apos;t compete with them; it reorganizes the firm so they all serve a common
        question: are we creating more value today than yesterday?
      </p>
      <ol className="canon-records">
        {vlg.comparisons.map((c) => (
          <li className="canon-record" id={c.model.toLowerCase().replace(/\s+/g, '-')} key={c.model}>
            <p className="canon-record-eyebrow">Comparison</p>
            <h3 className="canon-record-title">{c.model}</h3>
            <p className="canon-record-body">{c.definition}</p>
            <div className="canon-record-meta">
              <div>
                <p className="canon-record-meta-label">Limitation</p>
                <ul className="canon-record-meta-list">
                  <li>{c.limitation}</li>
                </ul>
              </div>
              <div>
                <p className="canon-record-meta-label">Value-Led difference</p>
                <ul className="canon-record-meta-list">
                  <li>{c.difference}</li>
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* WHAT WE BELIEVE: canon does not number them, and the Five Core Beliefs are a different five (Chris, 2026-11-25). */}
      <p className="canon-section-label">What We Believe</p>
      <h2 className="canon-section-sub">The convictions Value-Led Growth carries.</h2>
      <ol className="canon-records">
        {vlg.beliefs.map((b) => (
          <li className="canon-record" key={b.heading}>
            <h3 className="canon-record-title">{b.heading}</h3>
            <p className="canon-record-body">{b.body}</p>
          </li>
        ))}
      </ol>

      {/* THE TRANSFORMATION PATH */}
      <p className="canon-section-label">The transformation path</p>
      <h2 className="canon-section-sub">Pilot → Collapse → Separation → Evolution.</h2>
      <div className="canon-callout">
        <p className="canon-callout-label">An honest assessment</p>
        <div className="canon-callout-body" dangerouslySetInnerHTML={{ __html: vlg.assessmentHtml }} />
      </div>
      <ol className="canon-records">
        {vlg.steps.map((s, i) => (
          <li className="canon-record" key={s.heading}>
            {/* "Step", not "Stage": the Value Path's eight are the stages (Chris, 2026-11-25). */}
            <p className="canon-record-eyebrow">Step {i + 1}</p>
            <h3 className="canon-record-title">{s.heading}</h3>
            <p className="canon-record-body">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="canon-callout">
        <p className="canon-callout-label">Timeline framing</p>
        <div className="canon-callout-body" dangerouslySetInnerHTML={{ __html: vlg.timelineHtml }} />
      </div>

      {/* THE INVITATION */}
      <p className="canon-section-label">The invitation</p>
      <h2 className="canon-section-sub">The question the framework asks of its reader.</h2>
      <section className="canon-prose" dangerouslySetInnerHTML={{ __html: vlg.invitationHtml }} />

      <div className="canon-callout">
        <p className="canon-callout-label">Where this fits</p>
        <p className="canon-callout-body">
          Read alongside the <a href="/value-path">Value Path</a>: the Path is the relational map;
          Value-Led Growth is what compounds across it. The <a href="/three-orgs">Three-Org Model</a>{' '}
          is the structure the philosophy produces. The <a href="/value-loop">Value Loop</a> is how
          value actually emerges, running continuously and all at once.
        </p>
      </div>
    </CanonArchetype>
  );
}
