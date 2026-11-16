import { dateKey, addDays, startOfWeek, validSchedule, readBackup } from './model.js';
test('uses local dates across month/year boundaries and starts weeks on Monday', () => {
  expect(dateKey(addDays(new Date(2026, 11, 31, 12), 1))).toBe('2027-01-01');
  expect(dateKey(startOfWeek(new Date(2026, 10, 15, 12)))).toBe('2026-11-09');
});
test('rejects impossible dates, unsupported slots, and unbounded fields in backups', () => {
  const booking = { student: 'Student', interviewer: 'Interviewer', notes: '' };
  expect(validSchedule({ version: 1, appointments: { '2026-02-30|09:00': booking } })).toBe(false);
  expect(validSchedule({ version: 1, appointments: { '2026-11-16|12:30': booking } })).toBe(false);
  expect(validSchedule({ version: 1, appointments: { '2026-11-16|09:00|': booking } })).toBe(false);
  expect(
    validSchedule({
      version: 1,
      appointments: { '2026-11-16|09:00': { ...booking, student: ' ' } },
    }),
  ).toBe(false);
  expect(
    validSchedule({
      version: 1,
      appointments: { '2026-11-16|09:00': { ...booking, notes: 'x'.repeat(1001) } },
    }),
  ).toBe(false);
});
test('rejects oversized backups before reading them', async () => {
  await expect(readBackup(new File(['x'.repeat(2 * 1024 * 1024 + 1)], 'big.json'))).rejects.toThrow(
    'smaller than 2 MB',
  );
});
