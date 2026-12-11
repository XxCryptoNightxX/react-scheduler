import React, { useState } from 'react';
import { expect } from 'storybook/test';
import { cad, componentExample } from './examples/ComponentExample.jsx';

const repo = 'https://github.com/XxCryptoNightxX/LightBnB_WebApp/blob/master/public/';
const cabin = 'Cedarline Cabin';
const cabinPhoto = 'https://raw.githubusercontent.com/XxCryptoNightxX/LightBnB_WebApp/0f0d5df2279cf7cc72b80aff8e7b38de0462e63a/public/images/destinations/tofino-cabin.webp';

export default {
  id: 'components-lightbnb',
  title: 'Components/LightBnB',
  decorators: [componentExample],
  parameters: { implementation: repo + 'javascript/index.js' },
};

function SearchForm() {
  const [result, setResult] = useState('');
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const city = new FormData(event.currentTarget).get('city').trim();
      setResult(city ? 'Showing sample stays in ' + city + '.' : 'Showing all sample stays.');
    }} onReset={() => setResult('')}>
      <div className="component-fields">
        <label>City <input name="city" placeholder="e.g. Tofino" /></label>
        <label>Minimum CAD <input type="number" name="minimum" min="0" /></label>
        <label>Maximum CAD <input type="number" name="maximum" min="0" /></label>
        <label>Minimum rating <input type="number" name="rating" min="0" max="5" step="0.1" /></label>
      </div>
      <div className="component-actions"><button type="submit">Search</button><button type="reset">Reset</button></div>
      <p role="status">{result}</p>
    </form>
  );
}

export const SearchFilters = { render: SearchForm, parameters: { implementation: repo + 'index.html' } };

export const RentalCard = () => (
  <article>
    <img src={cabinPhoto} alt="A-frame cabin among trees" />
    <p>Tofino, British Columbia</p>
    <h2>{cabin}</h2>
    <p>A forest cabin with room to dry jackets after a beach walk.</p>
    <p className="component-highlight">{cad(26400)} per night</p>
  </article>
);

function BookingForm() {
  const [message, setMessage] = useState('');
  function book(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setMessage(fields.get('checkout') > fields.get('checkin')
      ? 'Sample booking added.'
      : 'Checkout needs to be after check-in.');
  }
  return (
    <form onSubmit={book}>
      <h2>Select dates</h2>
      <div className="component-fields">
        <label>Check-in <input type="date" name="checkin" defaultValue="2032-07-08" required /></label>
        <label>Checkout <input type="date" name="checkout" defaultValue="2032-07-10" required /></label>
      </div>
      <button type="submit">Book stay</button>
      <p role="status">{message}</p>
    </form>
  );
}

export const BookingDates = {
  render: BookingForm,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Book stay' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Sample booking added.');
  },
};

function TripExample() {
  const [cancelled, setCancelled] = useState(false);
  return (
    <article>
      <h2>{cabin}</h2>
      <p>July 8–10 · {cad(52800)} total</p>
      <p role="status">{cancelled ? 'Cancelled' : 'Upcoming'}</p>
      <button type="button" disabled={cancelled} onClick={() => setCancelled(true)}>Cancel reservation</button>
    </article>
  );
}

export const TripCard = { render: TripExample };

function HostForm() {
  const [published, setPublished] = useState(false);
  return (
    <form onSubmit={(event) => { event.preventDefault(); setPublished(true); }}>
      <h2>Host a stay</h2>
      <label>Listing title <input name="title" required /></label>
      <label>Description <textarea rows={3} name="description" required /></label>
      <label>Nightly price (CAD) <input type="number" name="price" min="1" step="0.01" required /></label>
      <button type="submit">Publish listing</button>
      {published && <p role="status">Sample listing published.</p>}
    </form>
  );
}

export const HostListingForm = { render: HostForm, parameters: { implementation: repo + 'index.html' } };

function Review() {
  const [saved, setSaved] = useState(false);
  return (
    <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }}>
      <label>Rating (1–5)
        <select name="rating" defaultValue="5">
          {[1, 2, 3, 4, 5].map((rating) => <option key={rating}>{rating}</option>)}
        </select>
      </label>
      <label>Review <textarea rows={3} maxLength={500} required /></label>
      <button type="submit">Submit review</button>
      {saved && <p role="status">Sample review saved.</p>}
    </form>
  );
}

export const ReviewForm = { render: Review };
export const NoMatches = () => <p role="status">No stays match your search.</p>;
