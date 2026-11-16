import React, { useState } from 'react';
import Button from '../src/components/Button.jsx';
import DayList from '../src/components/DayList.jsx';
import Appointment from '../src/components/Appointment/index.jsx';

export default { title: 'Scheduler/Components' };
export const Buttons = () => (
  <div className="form-actions">
    <Button>Default</Button>
    <Button confirm>Confirm</Button>
    <Button danger>Cancel</Button>
    <Button disabled>Disabled</Button>
  </div>
);
export const Days = () => {
  const [day, setDay] = useState('Monday');
  return (
    <div className="sidebar" style={{ maxWidth: 300 }}>
      <DayList
        day={day}
        setDay={setDay}
        days={[
          { name: 'Monday', dateNumber: 16, spots: 7 },
          { name: 'Tuesday', dateNumber: 17, spots: 1 },
          { name: 'Wednesday', dateNumber: 18, spots: 0 },
        ]}
      />
    </div>
  );
};
export const Booking = () => {
  const [booking, setBooking] = useState(null);
  return (
    <div style={{ maxWidth: 800 }}>
      <Appointment
        time="09:00"
        booking={booking}
        onSave={setBooking}
        onDelete={() => setBooking(null)}
      />
    </div>
  );
};
export const Booked = () => (
  <Appointment
    time="13:00"
    booking={{
      student: 'Example student',
      interviewer: 'Example interviewer',
      notes: 'A sample interview for the component preview.',
    }}
  />
);
