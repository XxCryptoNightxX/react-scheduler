import React, { useState } from 'react';
import DayList from '../src/components/DayList.jsx';

const sampleDays = [
  { name: 'Monday', dateNumber: 16, spots: 7 },
  { name: 'Tuesday', dateNumber: 17, spots: 1 },
  { name: 'Wednesday', dateNumber: 18, spots: 0 },
];

export default {
  id: 'scheduler-week-navigation',
  title: 'Components/Interview Scheduler/Week Navigation',
  component: DayList,
};

export const ChooseADay = () => {
  const [day, setDay] = useState('Monday');
  return (
    <div className="sidebar" style={{ maxWidth: 300 }}>
      <DayList day={day} setDay={setDay} days={sampleDays} />
    </div>
  );
};
