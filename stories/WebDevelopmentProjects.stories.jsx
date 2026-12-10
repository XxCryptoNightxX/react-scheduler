import React from 'react';
import './WebDevelopmentProjects.css';

const projects = [
  ['TinyApp', 'Shorten links, manage them from your account, and see how often they’re visited.', 3003, 'tinyapp', 'finish/tinyapp'],
  ['Tweeter', 'Write short posts and see them in a timeline that persists between visits.', 3004, 'live-tweeter', 'finish/tweeter'],
  ['Scheduler', 'Book, reschedule, or cancel interviews and see the remaining slots for each day.', 3002, 'react-scheduler', 'finish/standalone-app'],
  ['Jungle', 'Browse the Rails storefront, fill a cart, and place a demo order.', 3005, 'jungle-rails', 'finish/jungle'],
];

export default { title: 'Web Development/Projects', parameters: { layout: 'fullscreen' } };

export const Catalog = () => (
  <main className="course-catalog">
    <h1>Lighthouse Labs Web Development</h1>
    <p>Live demos run on the NUC. GitHub links open the project branches and setup guides.</p>
    <ul className="course-projects">
      {projects.map(([name, description, port, repository, branch]) => (
        <li className="course-project" key={name}>
          <h2>{name}</h2>
          <p>{description}</p>
          <div className="course-project-links">
            <a href={`http://127.0.0.1:${port}/`} target="_blank" rel="noreferrer" aria-label={`Open ${name} demo`}>Open demo</a>
            <a href={`https://github.com/XxCryptoNightxX/${repository}/tree/${branch}`} target="_blank" rel="noreferrer" aria-label={`View ${name} on GitHub`}>GitHub</a>
          </div>
        </li>
      ))}
    </ul>
  </main>
);
