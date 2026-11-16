import React from 'react';
export default function DayListItem({
  name = 'Day',
  spots = 0,
  selected = false,
  setDay,
  date,
  dateNumber,
}) {
  const label =
    spots === 0 ? 'no spots remaining' : `${spots} spot${spots === 1 ? '' : 's'} remaining`;
  const classes = [
    'day-list__item',
    selected && 'day-list__item--selected',
    spots === 0 && 'day-list__item--full',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <li className={classes}>
      <button type="button" aria-pressed={selected} onClick={() => setDay?.(date || name)}>
        <span className="day-date" aria-hidden="true">
          {dateNumber || '·'}
        </span>
        <span className="day-details">
          <span className="day-name">{name}</span> <span className="day-spots">{label}</span>
        </span>
        <span className="day-arrow" aria-hidden="true">
          ↗
        </span>
      </button>
    </li>
  );
}
