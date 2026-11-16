import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import DayListItem from '../DayListItem.jsx';

test.each([
  [0, 'no spots remaining'],
  [1, '1 spot remaining'],
  [2, '2 spots remaining'],
])('labels %i remaining spots', (spots, text) => {
  render(
    <ul>
      <DayListItem name="Monday" spots={spots} />
    </ul>,
  );
  expect(screen.getByText(text)).toBeInTheDocument();
});
test('selects a day with the keyboard and exposes selected state', async () => {
  const user = userEvent.setup();
  const setDay = vi.fn();
  render(
    <ul>
      <DayListItem name="Monday" spots={2} selected setDay={setDay} />
    </ul>,
  );
  const button = screen.getByRole('button');
  expect(button).toHaveAttribute('aria-pressed', 'true');
  button.focus();
  await user.keyboard('{Enter}');
  expect(setDay).toHaveBeenCalledWith('Monday');
});
