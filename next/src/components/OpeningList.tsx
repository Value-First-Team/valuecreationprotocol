/**
 * OpeningList — what a framework page opens with: its version and date, and every item by name with one line for each, in
 * the page as it is sent (nothing to press). The words come from lib/opening-lists.ts; the look is .canon-opening* in
 * vcp-archetypes.css. Server Component.
 */
// hand-roll-exempt: a plain list in the canon-* vocabulary every canon page on this site is dressed by; it has no control.
import type { FrameworkKey } from '@vf/brand';
import { openingList, type OpeningGroup } from '@/lib/opening-lists';

export function OpeningList({ framework, name }: { framework: FrameworkKey; name: string }) {
  const list = openingList(framework);
  // Numbers run on through the groups (the Value Path's fifth stage is the first of its second group).
  const starts = list.groups.map((_, i) => 1 + list.groups.slice(0, i).reduce((n, g) => n + g.items.length, 0));
  const numbered = (g: OpeningGroup) => list.ordered && !g.apart;
  const items = (g: OpeningGroup, start: number) =>
    g.items.map((item, i) => (
      <li className="canon-opening-item" key={item.name}>
        {/* Set apart: the number's place stays empty, so its name and line stand under the others'. */}
        {list.ordered && (
          <span className="canon-opening-mark" aria-hidden="true">
            {numbered(g) && start + i}
          </span>
        )}
        {item.mark && <span className="canon-opening-mark">{item.mark}</span>}
        <span className="canon-opening-text">
          <strong className="canon-opening-name">{item.name}</strong> <span className="canon-opening-line">{item.line}</span>
          {item.note && (
            <>
              {' '}
              <span className="canon-opening-note">{item.note}</span>
            </>
          )}
        </span>
      </li>
    ));

  return (
    <section className="canon-opening" aria-label={`${name}, at a glance`}>
      {/* TEACH's list is on its stage, right above: its closing line comes before the version, to stand under the list. */}
      {!list.groups.length && list.closing && <p className="canon-opening-closing">{list.closing}</p>}
      <p className="canon-opening-version">
        Version {list.version} · effective {list.effective}
      </p>
      {list.groups.map((g, i) => (
        <div className="canon-opening-group" key={g.title ?? 'all'}>
          {g.title && <p className="canon-opening-title">{g.title}</p>}
          {g.intro && <p className="canon-opening-intro">{g.intro}</p>}
          {numbered(g) ? (
            <ol className="canon-opening-list" start={starts[i]}>
              {items(g, starts[i])}
            </ol>
          ) : (
            <ul className={framework === 'care' ? 'canon-opening-list canon-opening-peers' : 'canon-opening-list'}>{items(g, starts[i])}</ul>
          )}
        </div>
      ))}
      {list.groups.length > 0 && list.closing && <p className="canon-opening-closing">{list.closing}</p>}
    </section>
  );
}
