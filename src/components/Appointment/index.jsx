import React, { useId, useState } from 'react';
import Button from '../Button.jsx';
import { TIMES, formatTime, parseDate } from '../../model.js';

export default function Appointment({
  time = '09:00',
  date,
  isTimeBooked = () => false,
  booking,
  onSave = () => {},
  onDelete = () => {},
}) {
  const id = useId();
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [draft, setDraft] = useState({ student: '', interviewer: '', notes: '' });
  const [original, setOriginal] = useState();
  const [destination, setDestination] = useState({ date, time });
  const [error, setError] = useState('');
  function edit() {
    setDraft(booking || { student: '', interviewer: '', notes: '' });
    setOriginal(booking);
    setDestination({ date, time });
    setError('');
    setEditing(true);
  }
  function save(event) {
    event.preventDefault();
    const next = {
      student: draft.student.trim(),
      interviewer: draft.interviewer.trim(),
      notes: draft.notes.trim(),
    };
    if (!next.student || !next.interviewer) {
      setError('Enter a student name and an interviewer.');
      return;
    }
    if (date && (!parseDate(destination.date) || !TIMES.includes(destination.time))) {
      setError('Choose a valid appointment date and time.');
      return;
    }
    const saveError = onSave(next, destination.date, destination.time, original);
    if (saveError) {
      setError(saveError);
      return;
    }
    setEditing(false);
    setError('');
  }
  return (
    <article className="appointment" aria-label={`Appointment at ${formatTime(time)}`}>
      <div className="slot-time">
        <span>{formatTime(time)}</span>
        <span className="time-line" />
      </div>
      {editing ? (
        <form
          className="appointment-form"
          onSubmit={save}
          noValidate
          aria-label={`Book ${formatTime(time)}`}
        >
          <div className="form-heading">
            <h3>{original ? 'Edit appointment' : 'Book an interview'}</h3>
            <span>60 MINUTES</span>
          </div>
          {original && date && (
            <div className="form-fields destination-fields">
              <label>
                Appointment date
                <input type="date" min="1900-01-01" max="9999-12-31" value={destination.date}
                  onChange={(event) => setDestination({ ...destination, date: event.target.value })} />
              </label>
              <label>
                Appointment time
                <select value={destination.time}
                  onChange={(event) => setDestination({ ...destination, time: event.target.value })}>
                  {TIMES.map((slot) => {
                    const occupied = (destination.date !== date || slot !== time) &&
                      isTimeBooked(destination.date, slot);
                    return <option key={slot} value={slot} disabled={occupied}>
                      {formatTime(slot)}{occupied ? ' · booked' : ''}
                    </option>;
                  })}
                </select>
              </label>
            </div>
          )}
          <div className="form-fields">
            <label htmlFor={`${id}-student`}>
              Student name
              <input
                id={`${id}-student`}
                autoFocus
                maxLength={80}
                value={draft.student}
                onChange={(event) => setDraft({ ...draft, student: event.target.value })}
                required
              />
            </label>
            <label htmlFor={`${id}-interviewer`}>
              Interviewer
              <input
                id={`${id}-interviewer`}
                maxLength={80}
                value={draft.interviewer}
                onChange={(event) => setDraft({ ...draft, interviewer: event.target.value })}
                required
              />
            </label>
          </div>
          <label htmlFor={`${id}-notes`}>
            Notes <span className="optional">(optional)</span>
            <textarea
              id={`${id}-notes`}
              rows={2}
              maxLength={1000}
              value={draft.notes}
              onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
            />
          </label>
          {error && (
            <p role="alert" className="field-error">
              {error}
            </p>
          )}
          <div className="form-actions">
            <Button onClick={() => setEditing(false)}>Discard changes</Button>
            <Button confirm type="submit">
              Save appointment
            </Button>
          </div>
        </form>
      ) : booking ? (
        <div className="booked-card">
          <div className="booking-main">
            <div className="avatar" aria-hidden="true">
              {booking.student.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <span className="booking-label">STUDENT INTERVIEW</span>
              <h3>{booking.student}</h3>
              <p>with {booking.interviewer}</p>
            </div>
            <span className="booked-badge">Booked</span>
          </div>
          {booking.notes && <p className="booking-notes">{booking.notes}</p>}
          {confirming ? (
            <div className="cancel-confirmation" role="group" aria-label="Confirm cancellation">
              <p>Cancel this appointment? This frees the time slot.</p>
              <div className="form-actions">
                <Button onClick={() => setConfirming(false)}>Keep appointment</Button>
                <Button
                  danger
                  onClick={() => {
                    onDelete();
                    setConfirming(false);
                  }}
                >
                  Confirm cancellation
                </Button>
              </div>
            </div>
          ) : (
            <div className="booking-actions">
              <button onClick={edit}>Edit appointment</button>
              <button onClick={() => setConfirming(true)}>Cancel appointment</button>
            </div>
          )}
        </div>
      ) : (
        <button className="empty-slot" onClick={edit}>
          <span className="plus" aria-hidden="true">
            +
          </span>
          <span>
            Book an interview<span className="slot-hint">One hour. A new opportunity.</span>
          </span>
          <span className="available-badge">Available</span>
        </button>
      )}
    </article>
  );
}
