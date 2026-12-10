import React from 'react';
import './WebDevelopmentProjects.css';

export default { title: 'React/Projects', parameters: { layout: 'fullscreen' } };

export const Previews = () => (
  <main className="course-catalog">
    <h1>React projects</h1>
    <p>Open the live apps on the NUC.</p>
    <ul className="course-projects">
      <li className="course-project">
        <h2>Interview Scheduler</h2>
        <p>Book and move interviews, jump to a date, and back up the schedule.</p>
        <div className="course-project-links">
          <a href="http://127.0.0.1:3002/" target="_blank" rel="noreferrer">Open Scheduler</a>
        </div>
      </li>
      <li className="course-project">
        <h2>Quote Generator</h2>
        <p>Find a quote, copy it, or save it to your favorites.</p>
        <div className="course-project-links">
          <a href="http://127.0.0.1:3000/" target="_blank" rel="noreferrer">Open Quote Generator</a>
        </div>
      </li>
    </ul>
  </main>
);
