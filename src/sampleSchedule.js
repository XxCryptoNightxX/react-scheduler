import { addDays, dateKey, slotKey, startOfWeek } from './model.js';

const interviews = [
  [0, '10:00', 'Maya Desai', 'Jordan Park', 'Frontend portfolio walkthrough. Discuss a recent React project.'],
  [0, '14:00', 'Lucas Tremblay', 'Casey Chen', 'Practice explaining how an Express route handles validation.'],
  [1, '11:00', 'Amara Brooks', 'Morgan Reed', 'Pair programming on a small JavaScript refactor.'],
  [2, '10:00', 'Noah Kim', 'Jordan Park', 'Talk through a UI bug and show how you narrowed down the cause.'],
  [2, '15:00', 'Sofia Laurent', 'Casey Chen', 'Review a PostgreSQL schema and explain one query.'],
  [3, '13:00', 'Eli Dubois', 'Morgan Reed', 'Practice a behavioural interview with two teamwork examples.'],
  [4, '11:00', 'Priya Shah', 'Jordan Park', 'Demo a full-stack project and describe what you would improve.'],
  [4, '14:00', 'Mateo Silva', 'Casey Chen', 'Mock technical interview on API design and error handling.'],
  [5, '10:00', 'Zoe Martin', 'Morgan Reed', 'Weekend mock interview. Bring one question about accessibility.'],
  [6, '13:00', 'Avery Wilson', 'Jordan Park', 'Portfolio review and preparation for next week’s interviews.'],
];

export default function makeSampleSchedule(today) {
  const week = startOfWeek(today);
  return {
    version: 1,
    appointments: Object.fromEntries(interviews.map(([day, time, student, interviewer, notes]) => [
      slotKey(dateKey(addDays(week, day)), time),
      { student, interviewer, notes },
    ])),
  };
}
