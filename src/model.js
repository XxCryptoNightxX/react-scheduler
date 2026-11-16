export const STORAGE_KEY = 'interview-scheduler:v1';
export const TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
export const EMPTY_SCHEDULE = { version: 1, appointments: {} };

export function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1900 || year > 9999) return null;
  const date = new Date(year, month - 1, day, 12);
  return dateKey(date) === value ? date : null;
}
export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}
export function startOfWeek(date) {
  return addDays(
    new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12),
    -((date.getDay() + 6) % 7),
  );
}
export function slotKey(date, time) {
  return `${date}|${time}`;
}
export function formatTime(time) {
  const [hour, minute] = time.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
}
export function validSchedule(value) {
  if (
    !value ||
    value.version !== 1 ||
    !value.appointments ||
    typeof value.appointments !== 'object' ||
    Array.isArray(value.appointments)
  )
    return false;
  const entries = Object.entries(value.appointments);
  if (entries.length > 10000) return false;
  return entries.every(([key, booking]) => {
    const parts = key.split('|');
    const [date, time] = parts;
    return (
      parts.length === 2 &&
      parseDate(date) &&
      TIMES.includes(time) &&
      booking &&
      ['student', 'interviewer'].every(
        (field) =>
          typeof booking[field] === 'string' &&
          booking[field].trim().length > 0 &&
          booking[field].length <= 80,
      ) &&
      typeof booking.notes === 'string' &&
      booking.notes.length <= 1000
    );
  });
}
export function countForDate(appointments, date) {
  return TIMES.filter((time) => appointments[slotKey(date, time)]).length;
}
export function readBackup(file) {
  if (file.size > 2 * 1024 * 1024)
    return Promise.reject(new Error('Backup files must be smaller than 2 MB.'));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!validSchedule(data)) throw new Error('Invalid backup');
        resolve(data);
      } catch {
        reject(new Error('This file is not a supported scheduler backup.'));
      }
    };
    reader.onerror = () => reject(new Error('The backup file could not be read.'));
    reader.readAsText(file);
  });
}
export function downloadBackup(data) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `interview-scheduler-${dateKey(new Date())}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
