import React, { useState } from 'react';
import DayListItem from '../src/components/DayListItem.jsx';

export default {
  title: 'Scheduler/Day List Item',
  component: DayListItem,
  args: { name: 'Monday', dateNumber: 16, spots: 5 },
  decorators: [
    (Story) => (
      <div className="sidebar" style={{ maxWidth: 300 }}>
        <ul className="day-list"><Story /></ul>
      </div>
    ),
  ],
};

export const Unselected = { args: { selected: false } };
export const Selected = { args: { selected: true } };
export const Full = { args: { spots: 0 } };

function ClickableDay(args) {
  const [selected, setSelected] = useState(false);
  return <DayListItem {...args} selected={selected} setDay={() => setSelected(true)} />;
}

export const Clickable = { render: ClickableDay };
