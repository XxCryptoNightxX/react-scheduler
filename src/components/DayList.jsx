import React from 'react';
import DayListItem from './DayListItem.jsx';
export default function DayList({ days, day, setDay }) {
  return (
    <ul className="day-list">
      {days.map((item) => (
        <DayListItem
          key={item.date || item.id || item.name}
          {...item}
          selected={(item.date || item.name) === day}
          setDay={setDay}
        />
      ))}
    </ul>
  );
}
