'use client';
/**
 * WordFrameworkLeaf: the framework part of a word's page (its film, its lines, its deck, what exists for it), drawn by
 * @vf/recipes. This file holds only what is this site's: its name on the deck's events, and where a deck's own buttons go from
 * here. It is a client file because the deck takes functions.
 */
import { useMemo } from 'react';
import { FrameworkLeaf, type FrameworkLeafProps } from '@vf/recipes/vocabulary';
import { createDeckEventHandler } from '@vf/site-kit/analytics/deck-events';
import { deckHrefResolver } from '@vf/site-kit/vocabulary';

const deckHref = deckHrefResolver('https://valuecreationprotocol.com');

export function WordFrameworkLeaf(props: Omit<FrameworkLeafProps, 'onDeckEvent' | 'resolveDeckHref'>) {
  const onDeckEvent = useMemo(() => createDeckEventHandler({ property: 'valuecreationprotocol.com' }), []);
  return <FrameworkLeaf {...props} onDeckEvent={onDeckEvent} resolveDeckHref={deckHref} />;
}
