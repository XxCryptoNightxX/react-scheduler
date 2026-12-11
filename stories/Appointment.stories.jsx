import React, { useState } from 'react';
import { expect, userEvent } from 'storybook/test';
import Appointment from '../src/components/Appointment/index.jsx';

const exampleBooking = {
  student: 'Avery Chen',
  interviewer: 'Jordan Park',
  notes: 'Bring a recent project to discuss.',
};
const exampleDate = '2031-05-12';

function AppointmentPreview({ booking, isTimeBooked }) {
  const [slot, setSlot] = useState({ booking, date: exampleDate, time: '09:00' });
  return (
    <Appointment
      key={`${slot.date}|${slot.time}`}
      time={slot.time}
      date={slot.date}
      booking={slot.booking}
      isTimeBooked={isTimeBooked}
      onSave={(nextBooking, date, time) => {
        if (isTimeBooked?.(date, time)) return 'That time is already booked. Choose another time.';
        setSlot({ booking: nextBooking, date, time });
      }}
      onDelete={() => setSlot({ ...slot, booking: undefined })}
    />
  );
}

export default {
  id: 'scheduler-appointment',
  title: 'Components/Interview Scheduler/Appointment',
  component: Appointment,
  render: AppointmentPreview,
  decorators: [(Story) => <div style={{ maxWidth: 800 }}><Story /></div>],
};

export const Available = {};
export const Booked = { args: { booking: exampleBooking } };

export const CreateForm = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Book an interview/ }));
    await expect(canvas.getByRole('textbox', { name: 'Student name' })).toBeVisible();
  },
};

export const ValidationError = {
  play: async (context) => {
    await CreateForm.play(context);
    await userEvent.click(context.canvas.getByRole('button', { name: 'Save appointment' }));
    await expect(context.canvas.getByRole('alert')).toHaveTextContent(
      'Enter a student name and an interviewer.',
    );
  },
};

export const EditForm = {
  args: { booking: exampleBooking },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Edit appointment' }));
    await expect(canvas.getByRole('textbox', { name: 'Student name' })).toHaveValue(exampleBooking.student);
  },
};

export const Reschedule = {
  args: {
    booking: exampleBooking,
    isTimeBooked: (date, time) => date === exampleDate && time === '10:00',
  },
  play: async (context) => {
    await EditForm.play(context);
    await expect(context.canvas.getByRole('option', { name: /10:00 AM.*booked/ })).toBeDisabled();
  },
};

export const CancelConfirmation = {
  args: { booking: exampleBooking },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel appointment' }));
    await expect(canvas.getByRole('group', { name: 'Confirm cancellation' })).toBeVisible();
  },
};
