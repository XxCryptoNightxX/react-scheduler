import React, { useState } from 'react';
import { expect } from 'storybook/test';
import { componentExample } from './examples/ComponentExample.jsx';

const base = 'https://github.com/XxCryptoNightxX/tinyapp/blob/finish/tinyapp/views/';
const sampleLink = 'https://example.org/course-notes';

export default {
  id: 'components-tinyapp',
  title: 'Components/TinyApp',
  decorators: [componentExample],
  parameters: { implementation: base + 'link.ejs' },
};

function AccountForm({ register }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
      <h2>{register ? 'Create account' : 'Sign in'}</h2>
      <label>Email <input name="email" type="email" placeholder="reader@example.test" required /></label>
      <label>Password <input name="password" type="password" minLength={8} required /></label>
      <button type="submit">{register ? 'Create account' : 'Sign in'}</button>
      {submitted && <p role="status">Sample form submitted.</p>}
    </form>
  );
}

const accountSource = { implementation: base + 'account.ejs' };

export const SignIn = { render: () => <AccountForm register={false} />, parameters: accountSource };
export const CreateAccount = { render: () => <AccountForm register />, parameters: accountSource };

function DestinationForm({ editing }) {
  const [message, setMessage] = useState('');
  function save(event) {
    event.preventDefault();
    const address = new URL(new FormData(event.currentTarget).get('destination'));
    if (!['https:', 'http:'].includes(address.protocol) || address.username || address.password) {
      setMessage('Enter a complete HTTP or HTTPS URL.');
      return;
    }
    setMessage(editing ? 'Destination saved.' : 'Short link created at /u/example.');
  }
  return (
    <form onSubmit={save}>
      <label>Destination URL <input name="destination" type="url" defaultValue={editing ? sampleLink : ''} required /></label>
      <button type="submit">{editing ? 'Save destination' : 'Create short link'}</button>
      <p role="status">{message}</p>
    </form>
  );
}

export const ShortenUrl = {
  render: () => <DestinationForm editing={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Destination URL'), sampleLink);
    await userEvent.click(canvas.getByRole('button', { name: 'Create short link' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('/u/example');
  },
};

export const EditDestination = { render: () => <DestinationForm editing /> };

export const SavedLink = {
  render: () => (
    <dl className="component-pairs">
      <dt>Short link</dt><dd><code>/u/example</code></dd>
      <dt>Destination</dt><dd>{sampleLink}</dd>
      <dt>Visits</dt><dd>24</dd>
    </dl>
  ),
  parameters: { implementation: base + 'links.ejs' },
};

function DeleteExample() {
  const [deleted, setDeleted] = useState(false);
  return deleted ? <p role="status">Sample link deleted.</p> : (
    <details>
      <summary>Delete this link</summary>
      <p>Delete <code>/u/example</code> from the sample list?</p>
      <button type="button" onClick={() => setDeleted(true)}>Delete link</button>
    </details>
  );
}

export const DeleteLink = { render: DeleteExample };
