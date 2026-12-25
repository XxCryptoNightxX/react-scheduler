import React, { useRef, useState } from 'react';
import DayList from './DayList.jsx';
import Appointment from './Appointment/index.jsx';
import Button from './Button.jsx';
import usePersistentState from '../usePersistentState.js';
import makeSampleSchedule from '../sampleSchedule.js';
import {
  STORAGE_KEY,
  TIMES,
  EMPTY_SCHEDULE,
  dateKey,
  parseDate,
  formatTime,
  addDays,
  startOfWeek,
  countForDate,
  slotKey,
  validSchedule,
  readBackup,
  downloadBackup,
} from '../model.js';
import '../index.css';

export default function Application({ sampleSchedule }) {
  const [schedule, update, warning] = usePersistentState(
    STORAGE_KEY,
    sampleSchedule ?? EMPTY_SCHEDULE,
    validSchedule,
  );
  const [week, setWeek] = useState(() => startOfWeek(new Date()));
  const [selected, setSelected] = useState(() => dateKey(new Date()));
  const [notice, setNotice] = useState('');
  const [imported, setImported] = useState(null);
  const [importError, setImportError] = useState('');
  const fileInput = useRef(null);
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(week, index);
    const key = dateKey(date);
    return {
      date: key,
      name: date.toLocaleDateString('en', { weekday: 'long' }),
      dateNumber: date.getDate(),
      spots: TIMES.length - countForDate(schedule.appointments, key),
    };
  });
  const selectedIndex = days.findIndex((day) => day.date === selected);
  const selectedDate = addDays(week, Math.max(0, selectedIndex));
  const booked = countForDate(schedule.appointments, selected);
  const totalWeek = days.reduce((sum, day) => sum + (TIMES.length - day.spots), 0);
  function showDate(value) {
    const date = parseDate(value);
    if (!date) return;
    setWeek(startOfWeek(date));
    setSelected(value);
    setNotice('');
  }
  function moveWeek(offset) {
    const next = addDays(week, offset * 7);
    setWeek(next);
    setSelected(dateKey(addDays(next, Math.max(0, selectedIndex))));
    setNotice('');
  }
  function save(time, booking, date = selected, newTime = time, original) {
    const source = slotKey(selected, time);
    const destination = slotKey(date, newTime);
    let error = '';
    update((previous) => {
      const current = previous.appointments[source];
      if (current !== original && (!current || !original ||
        ['student', 'interviewer', 'notes'].some((field) => current[field] !== original[field]))) {
        error = 'This slot changed while you were editing. Close the form and check the schedule.';
        return previous;
      }
      if (source !== destination && previous.appointments[destination]) {
        error = 'That time is already booked. Choose another time.';
        return previous;
      }
      const appointments = { ...previous.appointments, [destination]: booking };
      if (source !== destination) delete appointments[source];
      return { version: 1, appointments };
    });
    if (error) return error;
    if (source !== destination) {
      showDate(date);
      setNotice(`Moved ${booking.student} to ${formatTime(newTime)}.`);
    } else {
      setNotice(`Appointment saved for ${booking.student}.`);
    }
  }
  function cancel(time) {
    update((previous) => {
      const appointments = { ...previous.appointments };
      delete appointments[slotKey(selected, time)];
      return { version: 1, appointments };
    });
    setNotice('Appointment cancelled. The time slot is available again.');
  }
  function addSampleInterviews() {
    const samples = makeSampleSchedule(week).appointments;
    const count = Object.keys(samples).filter((key) => !schedule.appointments[key]).length;
    if (count === 0) {
      setNotice('All sample time slots are already booked.');
      return;
    }
    update((previous) => ({ ...previous, appointments: { ...samples, ...previous.appointments } }));
    setNotice(count === 1 ? 'Added one sample interview.' : `Added ${count} sample interviews.`);
  }
  async function importFile(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setImportError('');
    setImported(null);
    try {
      setImported(await readBackup(file));
    } catch (error) {
      setImportError(error.message);
    }
  }
  function exportFile() {
    try {
      downloadBackup(schedule);
      setNotice('Backup downloaded. Keep it somewhere you can find it.');
    } catch {
      setImportError('The backup could not be downloaded in this browser.');
    }
  }
  return (
    <div className="scheduler-layout">
      <aside className="sidebar">
        <a className="brand" href="./" aria-label="Interview Scheduler home">
          <span className="brand-mark" aria-hidden="true">
            ↗
          </span>
          <span>
            interview
            <br />
            <strong>scheduler</strong>
          </span>
        </a>
        <div className="sidebar-rule" />
        <div className="sidebar-caption">
          <span>YOUR WEEK AT A GLANCE</span>
          <span className="week-dot" />
        </div>
        <nav aria-label="Choose a day">
          <DayList
            days={days}
            day={selected}
            setDay={(day) => {
              setSelected(day);
              setNotice('');
            }}
          />
        </nav>
        <div className="sidebar-bottom">
          <span className="local-indicator" />
          Your space to plan.
          <p>
            Saved on this browser.
            <br />
            Export a backup to keep a copy.
          </p>
        </div>
      </aside>
      <main className="schedule-main">
        <header className="schedule-header">
          <span className="section-kicker">MAKE ROOM FOR A GREAT CONVERSATION</span>
          <div className="title-row">
            <h1>Your interview week.</h1>
            <span className="week-summary">{totalWeek} booked this week</span>
          </div>
          <p>{sampleSchedule
            ? 'Try editing, rescheduling, or cancelling a fictional interview. Changes stay in this browser.'
            : 'A clear schedule. A little less back-and-forth.'}</p>
        </header>
        <div className="week-toolbar">
          <div className="week-navigation">
            <button aria-label="Previous week" onClick={() => moveWeek(-1)}>
              ←
            </button>
            <span>
              {week.toLocaleDateString('en', { month: 'short', day: 'numeric' })} –{' '}
              {addDays(week, 6).toLocaleDateString('en', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <button aria-label="Next week" onClick={() => moveWeek(1)}>
              →
            </button>
            <button
              className="this-week"
              onClick={() => {
                const now = new Date();
                setWeek(startOfWeek(now));
                setSelected(dateKey(now));
              }}
            >
              This week
            </button>
          </div>
          <div className="backup-actions">
            {sampleSchedule && <button onClick={addSampleInterviews}>Add sample interviews</button>}
            <button onClick={exportFile}>Export backup ↗</button>
            <button onClick={() => fileInput.current.click()}>Import backup</button>
            <input
              ref={fileInput}
              hidden
              type="file"
              accept=".json,application/json"
              aria-label="Import backup file"
              onChange={importFile}
            />
          </div>
        </div>
        <div className="schedule-tools">
          <label className="date-jump">
            Go to date
            <input type="date" min="1900-01-01" max="9999-12-31" value={selected}
              onChange={(event) => showDate(event.target.value)} />
          </label>
          <details className="scheduler-guide">
            <summary>How to use the scheduler</summary>
            <ol>
              <li>Pick a day from the week or use Go to date.</li>
              <li>Choose an available slot, enter both names and save.</li>
              <li>Open Edit appointment to update the details or select a different date and time.</li>
              <li>Export a backup to keep a copy of the schedule saved in this browser.</li>
            </ol>
          </details>
        </div>
        {(warning || importError) && (
          <p role="alert" className="storage-warning">
            {importError || warning}
          </p>
        )}
        {imported && (
          <section className="import-confirmation" aria-label="Confirm backup import">
            <h2>
              Restore {Object.keys(imported.appointments).length} appointment
              {Object.keys(imported.appointments).length === 1 ? '' : 's'}?
            </h2>
            <p>
              This replaces all appointments currently saved in this browser. Export a backup first
              if you want to keep them.
            </p>
            <div className="form-actions">
              <Button onClick={() => setImported(null)}>Keep current schedule</Button>
              <Button
                confirm
                onClick={() => {
                  update(imported);
                  setImported(null);
                  const firstSlot = Object.keys(imported.appointments).sort()[0];
                  if (firstSlot) {
                    const firstDate = firstSlot.split('|')[0];
                    showDate(firstDate);
                    setNotice(`Backup restored. Showing the first appointment on ${firstDate}.`);
                  } else {
                    setNotice('Empty backup restored. Your selected week was kept.');
                  }
                }}
              >
                Replace with backup
              </Button>
            </div>
          </section>
        )}
        <section className="daily-schedule" aria-label="Daily appointments">
          <div className="day-heading">
            <div>
              <p className="section-kicker">YOUR DAY, ORGANIZED</p>
              <h2>
                {selectedDate.toLocaleDateString('en', { weekday: 'long' })}{' '}
                <span>
                  {selectedDate.toLocaleDateString('en', { month: 'long', day: 'numeric' })}
                </span>
              </h2>
            </div>
            <span className="day-capacity">
              {booked} booked <span>·</span> {TIMES.length - booked} available
            </span>
          </div>
          <p className="schedule-status" role="status">
            {notice || 'Times follow your device’s local time zone. Each interview lasts one hour.'}
          </p>
          <div className="appointments" key={selected}>
            {TIMES.map((time) => (
              <Appointment
                key={time}
                time={time}
                date={selected}
                isTimeBooked={(date, time) => Boolean(schedule.appointments[slotKey(date, time)])}
                booking={schedule.appointments[slotKey(selected, time)]}
                onSave={(booking, date, newTime, original) => save(time, booking, date, newTime, original)}
                onDelete={() => cancel(time)}
              />
            ))}
          </div>
          <div className="day-end">
            <span />
            THAT’S YOUR DAY
            <span />
          </div>
        </section>
        <footer className="schedule-footer">
          <span>Thoughtful planning. Better conversations.</span>
          <span>Personal planner · stored on this device</span>
        </footer>
      </main>
    </div>
  );
}
