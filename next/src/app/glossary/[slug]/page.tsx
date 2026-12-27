/**
 * /glossary/<word>: one word of the Language of Value. The page is @vf/recipes' TermDetail, the same one valuefirstteam.com
 * drew these words with until they moved here (Chris, 26 December 2026), and the words, title and description are canon's.
 * The description is what the word means (`wordMeaning`), not its card's line, which speaks to the reader.
 *
 * A word that is also a part of a framework carries that part under it: its film, its lines, its deck in place, and what exists
 * for it. Those come from the ecosystem search, which needs no key, so this site still holds none.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TextLink } from '@vf/ui';
import { CardDownloadButton, TermDetail, leafBeyondBody, parentOf, relatedTerms, termTitle } from '@vf/recipes/vocabulary';
import { vocabBrowseCard } from '@vf/recipes/vocabulary-card';
import '@vf/recipes/deck.css';
import { publishedDeck } from '@vf/site-kit/search/deck';
import { withViewAddresses } from '@vf/site-kit/view-address';
import { termLeafItem, termLeafMedia } from '@vf/site-kit/vocabulary';
import { JsonLd } from '@/components/JsonLd';
import { WordFrameworkLeaf } from '@/components/WordFrameworkLeaf';
import { frameworkMedia } from '@/lib/framework-media';
import { WORDS, pageOf, wordAddresses, wordAt, wordDescription, wordMeaning, wordPath, wordText } from '@/lib/glossary';
import { SHARE_PICTURE, SITE } from '@/lib/site';
import { GLOSSARY, wordHref } from '@/lib/word-address';

/** One page for each word, and a 404 for anything else. */
export const generateStaticParams = () => wordAddresses().map((slug) => ({ slug }));
export const dynamicParams = false;

/** The narrowest a card holds its longest name, so the related cards take it too. */
const CARD_WIDTH = 240;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const word = wordAt((await params).slug);
  if (!word) return {};
  const url = SITE.url + wordPath(word);
  return {
    title: termTitle(word),
    description: wordDescription(word),
    openGraph: { type: 'website', siteName: SITE.name, locale: 'en_US', url, images: [SHARE_PICTURE] },
    alternates: { canonical: url },
  };
}

export default async function WordPage({ params }: Props) {
  const found = wordAt((await params).slug);
  if (!found) notFound();

  const url = SITE.url + wordPath(found);
  const body = wordText(found);
  const item = termLeafItem(found, { hrefBase: GLOSSARY, hasCard: (slug) => WORDS.some((w) => w.slug === slug), servesFramework: () => true });
  // A framework's part has a colour that follows the theme; the card's own is for the card's dark face only.
  const word = item ? { ...found, hueVar: item.hueVar } : found;
  const card = vocabBrowseCard(word, CARD_WIDTH);
  const related = relatedTerms(WORDS, word);

  const page = pageOf(found);
  let leaf = page && (
    <p className="glossary-page-link">
      <TextLink href={page.href} standalone>
        {page.why === 'figure' ? `See the figure: ${page.name}` : `Read the whole page: ${page.name}`}
      </TextLink>
    </p>
  );
  if (item) {
    const media = withViewAddresses(termLeafMedia(item, await frameworkMedia(item.framework)));
    const deck = media.primaryDeckSlug ? withViewAddresses(await publishedDeck(media.primaryDeckSlug)) : null;
    leaf = (
      <WordFrameworkLeaf
        // What the word's own text already says isn't said again.
        item={withViewAddresses(leafBeyondBody(item, body))}
        accent={word.hue}
        film={media.film}
        episodes={media.episodes}
        articles={media.articles}
        deck={deck}
        deckHref={deck?.url}
        otherDecks={media.otherDecks}
        playbook={media.playbook}
      />
    );
  }

  return (
    <div className="hub-body">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTerm',
          name: word.term,
          description: wordMeaning(found),
          url,
          inDefinedTermSet: SITE.url + GLOSSARY,
        }}
      />
      <div className="hub-body-inner">
        <TermDetail
          term={word}
          card={card}
          body={body}
          parent={parentOf(WORDS, word)}
          related={{ label: related.label, terms: related.terms.map((term) => ({ term, card: vocabBrowseCard(term, CARD_WIDTH) })) }}
          hrefBase={GLOSSARY}
          termHref={wordHref}
          indexLabel="Glossary"
          canonicalUrl={url}
          cardOverlay={<CardDownloadButton card={card} filename={word.term} />}
          leaf={leaf}
        />
      </div>
    </div>
  );
}
