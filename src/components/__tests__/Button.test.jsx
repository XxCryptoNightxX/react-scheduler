import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import Button from '../Button.jsx';

test('renders its label and correct variants', () => {
  render(
    <>
      <Button>Default</Button>
      <Button confirm>Confirm</Button>
      <Button danger>Danger</Button>
    </>,
  );
  expect(screen.getByRole('button', { name: 'Default' })).toHaveClass('button');
  expect(screen.getByRole('button', { name: 'Confirm' })).toHaveClass('button--confirm');
  expect(screen.getByRole('button', { name: 'Danger' })).toHaveClass('button--danger');
});
test('supports clicks and prevents disabled clicks', async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(
    <>
      <Button onClick={onClick}>Clickable</Button>
      <Button disabled onClick={onClick}>
        Disabled
      </Button>
    </>,
  );
  await user.click(screen.getByRole('button', { name: 'Clickable' }));
  await user.click(screen.getByRole('button', { name: 'Disabled' }));
  expect(onClick).toHaveBeenCalledTimes(1);
});
