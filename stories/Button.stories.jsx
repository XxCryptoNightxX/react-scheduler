import React, { useState } from 'react';
import { expect } from 'storybook/test';
import Button from '../src/components/Button.jsx';

export default { title: 'Scheduler/Button', component: Button };

export const Base = { args: { children: 'Base' } };
export const Confirm = { args: { children: 'Confirm', confirm: true } };
export const Danger = { args: { children: 'Cancel', danger: true } };
export const Disabled = { args: { children: 'Disabled', disabled: true } };

function ClickableButton() {
  const [clicks, setClicks] = useState(0);
  return (
    <>
      <Button clickable onClick={() => setClicks((count) => count + 1)}>Clickable</Button>
      <p role="status">Clicks: {clicks}</p>
    </>
  );
}

export const Clickable = {
  render: ClickableButton,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Clickable' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Clicks: 1');
  },
};
