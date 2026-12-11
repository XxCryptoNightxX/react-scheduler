import React, { useState } from 'react';
import { expect } from 'storybook/test';
import { componentExample } from './examples/ComponentExample.jsx';

const sampleQuote = 'Set aside enough time to finish the small things well.';
const secondQuote = 'Start with the part of the work you can explain to someone else.';
const appSource = 'https://github.com/XxCryptoNightxX/quote-generator/blob/master/src/App.jsx';

export default {
  id: 'components-quote-generator',
  title: 'Components/Quote Generator',
  decorators: [componentExample],
  parameters: { implementation: appSource },
};

export const FeaturedQuote = () => (
  <section aria-labelledby="featured-title">
    <h2 id="featured-title">Current quote</h2>
    <blockquote>{sampleQuote}</blockquote>
    <p>Local collection</p>
  </section>
);

function QuoteActionsExample() {
  const [quote, setQuote] = useState(sampleQuote);
  const [notice, setNotice] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(quote);
      setNotice('Quote copied.');
    } catch {
      setNotice('You can select and copy the quote.');
    }
  }
  return (
    <>
      <blockquote>{quote}</blockquote>
      <div className="component-actions">
        <button type="button" onClick={() => {
          setQuote(quote === sampleQuote ? secondQuote : sampleQuote);
          setNotice('Quote added to history.');
        }}>Add quote</button>
        <button type="button" onClick={copy}>Copy current quote</button>
      </div>
      <p role="status">{notice}</p>
    </>
  );
}

export const QuoteActions = { render: QuoteActionsExample };

function FavoriteExample() {
  const [favorite, setFavorite] = useState(false);
  return (
    <div className="component-actions">
      <span>{sampleQuote}</span>
      <button type="button" aria-pressed={favorite} onClick={() => setFavorite(!favorite)}>
        {favorite ? 'Saved' : 'Save to favorites'}
      </button>
    </div>
  );
}

export const FavoriteToggle = {
  render: FavoriteExample,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save to favorites' }));
    await expect(canvas.getByRole('button', { name: 'Saved' })).toHaveAttribute('aria-pressed', 'true');
  },
};

function CollectionExample() {
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  return (
    <>
      <div className="component-actions" aria-label="Quote filters">
        <button type="button" aria-pressed={!favoritesOnly} onClick={() => setFavoritesOnly(false)}>All quotes</button>
        <button type="button" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly(true)}>Favorites</button>
      </div>
      <ul><li>{sampleQuote}</li>{!favoritesOnly && <li>{secondQuote}</li>}</ul>
    </>
  );
}

export const CollectionFilter = { render: CollectionExample };

function ClearHistoryExample() {
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);
  if (cleared) return <p role="status">History cleared. Favorites were kept.</p>;
  if (!confirming) return <button type="button" onClick={() => setConfirming(true)}>Clear history</button>;
  return (
    <section aria-label="Clear history confirmation">
      <p>Remove quotes from history and keep your favorites?</p>
      <div className="component-actions">
        <button type="button" onClick={() => setConfirming(false)}>Keep history</button>
        <button type="button" onClick={() => setCleared(true)}>Confirm clear</button>
      </div>
    </section>
  );
}

export const ClearHistory = { render: ClearHistoryExample };
export const EmptyCollection = () => <p>Your history is empty. Add a quote to start your collection.</p>;
