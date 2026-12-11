import React, { useState } from 'react';
import { expect } from 'storybook/test';
import { componentExample } from './examples/ComponentExample.jsx';

const markup = 'https://github.com/XxCryptoNightxX/tweeter/blob/master/public/index.html';
const client = 'https://github.com/XxCryptoNightxX/tweeter/blob/master/public/scripts/client.js';

export default {
  id: 'components-tweeter',
  title: 'Components/Tweeter',
  decorators: [componentExample],
  parameters: { implementation: client },
};

function Composer({ initialText = '' }) {
  const [text, setText] = useState(initialText);
  const [status, setStatus] = useState('');
  const remaining = 140 - Array.from(text).length;
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      setText('');
      setStatus('Sample post published.');
    }}>
      <label>Write a post <textarea rows={3} value={text} onChange={(event) => setText(event.target.value)} /></label>
      <output aria-live="polite">{remaining < 0 ? (-remaining) + ' characters over the limit' : remaining + ' characters left'}</output>
      <button type="submit" disabled={!text.trim() || remaining < 0}>Post</button>
      <p role="status">{status}</p>
    </form>
  );
}

export const ComposePost = {
  render: Composer,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Write a post'), 'My first sample post');
    await userEvent.click(canvas.getByRole('button', { name: 'Post' }));
    await expect(canvas.getByText('Sample post published.')).toBeVisible();
  },
};

export const OverLimit = { render: Composer, args: { initialText: 'A'.repeat(141) } };

function Profile() {
  const [profile, setProfile] = useState({ name: 'Avery Chen', handle: 'averyc' });
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setProfile({ name: data.get('name'), handle: data.get('handle').replace(/^@/, '') });
    }}>
      <label>Display name <input name="name" defaultValue={profile.name} maxLength={36} required /></label>
      <label>Handle <input name="handle" defaultValue={profile.handle} maxLength={20} pattern="@?[a-zA-Z0-9_]+" required /></label>
      <button type="submit">Save profile</button>
      <p role="status">{profile.name} · @{profile.handle}</p>
    </form>
  );
}

export const PostingProfile = { render: Profile };

export const TimelinePost = () => (
  <article>
    <h2>Avery Chen</h2>
    <p>@averyc · 10 minutes ago</p>
    <p>Today I wrote my first test for the character counter. It caught the emoji case.</p>
  </article>
);

export const EmptyTimeline = {
  render: () => <p>No posts yet. Write something to start the timeline.</p>,
  parameters: { implementation: markup },
};
