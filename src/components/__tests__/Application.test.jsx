import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, afterEach, vi } from 'vitest';
import Application from '../Application.jsx';
import { STORAGE_KEY } from '../../model.js';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 10, 16, 12));
});
afterEach(() => vi.useRealTimers());
const firstSlot = () => screen.getByRole('article', { name: 'Appointment at 9:00 AM' });
async function startBooking(user) {
  await user.click(within(firstSlot()).getByRole('button', { name: /Book an interview/ }));
}
async function fillBooking(user, student = 'Taylor Example', interviewer = 'Morgan Example') {
  await user.type(screen.getByLabelText('Student name'), student);
  await user.type(screen.getByLabelText('Interviewer'), interviewer);
  await user.click(screen.getByRole('button', { name: 'Save appointment' }));
}

test('books an interview, updates availability, and restores it after reload', async () => {
  const user = userEvent.setup();
  const view = render(<Application />);
  await startBooking(user);
  await fillBooking(user);
  expect(within(firstSlot()).getByText('Taylor Example')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Monday/ })).toHaveTextContent('6 spots remaining');
  expect(
    JSON.parse(localStorage.getItem(STORAGE_KEY)).appointments['2026-11-16|09:00'].student,
  ).toBe('Taylor Example');
  view.unmount();
  render(<Application />);
  expect(within(firstSlot()).getByText('Taylor Example')).toBeInTheDocument();
});

test('requires names and allows discarding an unfinished appointment', async () => {
  const user = userEvent.setup();
  render(<Application />);
  await startBooking(user);
  await user.click(screen.getByRole('button', { name: 'Save appointment' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a student name and an interviewer');
  await user.click(screen.getByRole('button', { name: 'Discard changes' }));
  expect(
    within(firstSlot()).getByRole('button', { name: /Book an interview/ }),
  ).toBeInTheDocument();
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
});

test('edits an appointment without consuming another slot and confirms cancellation', async () => {
  const user = userEvent.setup();
  render(<Application />);
  await startBooking(user);
  await fillBooking(user);
  await user.click(within(firstSlot()).getByRole('button', { name: 'Edit appointment' }));
  await user.clear(screen.getByLabelText('Student name'));
  await user.type(screen.getByLabelText('Student name'), 'Updated student');
  await user.click(screen.getByRole('button', { name: 'Save appointment' }));
  expect(screen.getByRole('button', { name: /Monday/ })).toHaveTextContent('6 spots remaining');
  await user.click(within(firstSlot()).getByRole('button', { name: 'Cancel appointment' }));
  await user.click(screen.getByRole('button', { name: 'Keep appointment' }));
  expect(screen.getByText('Updated student')).toBeInTheDocument();
  await user.click(within(firstSlot()).getByRole('button', { name: 'Cancel appointment' }));
  await user.click(screen.getByRole('button', { name: 'Confirm cancellation' }));
  expect(screen.getByRole('button', { name: /Monday/ })).toHaveTextContent('7 spots remaining');
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).appointments).toEqual({});
});

test('keeps bookings isolated by day and week', async () => {
  const user = userEvent.setup();
  render(<Application />);
  await startBooking(user);
  await fillBooking(user);
  await user.click(screen.getByRole('button', { name: /Tuesday/ }));
  expect(screen.queryByText('Taylor Example')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Next week' }));
  expect(screen.getByRole('heading', { name: /Tuesday November 24/ })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'This week' }));
  expect(screen.getByText('Taylor Example')).toBeInTheDocument();
});

test('validates imports and requires confirmation before replacing appointments', async () => {
  const user = userEvent.setup();
  render(<Application />);
  const fileInput = screen.getByLabelText('Import backup file');
  await user.upload(
    fileInput,
    new File(['{"version":1,"appointments":{"bad":"bad"}}'], 'bad.json', {
      type: 'application/json',
    }),
  );
  expect(await screen.findByRole('alert')).toHaveTextContent('not a supported scheduler backup');
  const data = {
    version: 1,
    appointments: {
      '2026-11-16|09:00': {
        student: 'Imported student',
        interviewer: 'Imported interviewer',
        notes: 'Backup note',
      },
    },
  };
  await user.upload(
    fileInput,
    new File([JSON.stringify(data)], 'backup.json', { type: 'application/json' }),
  );
  await screen.findByRole('heading', { name: 'Restore 1 appointment?' });
  expect(screen.queryByText('Imported student')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Replace with backup' }));
  expect(within(firstSlot()).getByText('Imported student')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual(data);
});

test('keeps working when storage is malformed or unwritable', async () => {
  localStorage.setItem(STORAGE_KEY, 'invalid json');
  const user = userEvent.setup();
  render(<Application />);
  expect(screen.getByRole('alert')).toHaveTextContent('Saved data could not be read');
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage denied');
  });
  await startBooking(user);
  await fillBooking(user);
  expect(screen.getByRole('alert')).toHaveTextContent('this visit only');
  expect(within(firstSlot()).getByText('Taylor Example')).toBeInTheDocument();
});

test('opens the earliest imported appointment across weeks after confirmation only', async () => {
  const user = userEvent.setup();
  render(<Application />);
  const booking = { student: 'Earlier imported student', interviewer: 'Demo interviewer', notes: '' };
  const data = { version: 1, appointments: {
    '2027-01-12|10:00': { ...booking, student: 'Later imported student' },
    '2026-12-31|09:00': booking,
    '2026-12-31|13:00': { ...booking, student: 'Afternoon student' },
  } };
  await user.upload(screen.getByLabelText('Import backup file'), new File([JSON.stringify(data)], 'future.json', { type: 'application/json' }));
  await screen.findByRole('heading', { name: 'Restore 3 appointments?' });
  expect(screen.getByRole('heading', { name: /Monday November 16/ })).toBeInTheDocument();
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Replace with backup' }));
  expect(screen.getByRole('heading', { name: /Thursday December 31/ })).toBeInTheDocument();
  expect(screen.getByLabelText('Go to date')).toHaveValue('2026-12-31');
  expect(within(firstSlot()).getByText('Earlier imported student')).toBeInTheDocument();
  expect(screen.queryByText('Later imported student')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Showing the first appointment on 2026-12-31');
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual(data);
});

test('restoring an empty backup keeps the selected week and date', async () => {
  const user = userEvent.setup();
  render(<Application />);
  await user.click(screen.getByRole('button', { name: 'Next week' }));
  const data = { version: 1, appointments: {} };
  await user.upload(screen.getByLabelText('Import backup file'), new File([JSON.stringify(data)], 'empty.json', { type: 'application/json' }));
  await screen.findByRole('heading', { name: 'Restore 0 appointments?' });
  await user.click(screen.getByRole('button', { name: 'Replace with backup' }));
  expect(screen.getByRole('heading', { name: /Monday November 23/ })).toBeInTheDocument();
  expect(screen.getByLabelText('Go to date')).toHaveValue('2026-11-23');
  expect(screen.getByRole('status')).toHaveTextContent('Empty backup restored. Your selected week was kept.');
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual(data);
});
