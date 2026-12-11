import React from 'react';
import './WebDevelopmentProjects.css';

const projects = [
  {
    name: 'TinyApp', description: 'Shorten links, manage them from your account, and see how often they’re visited.',
    port: 3003, source: 'tinyapp/tree/finish/tinyapp',
  },
  {
    name: 'Tweeter', description: 'Write short posts and see them in a timeline that persists between visits.',
    port: 3004, source: 'tweeter', story: 'tweeter',
    steps: [
      'Select Show sample posts to see an example feed.',
      'Select Edit posting profile and enter a display name and handle.',
      'Type a post. Check how the counter and Post button respond when you exceed 140 characters.',
      'Publish the post and reload. The author, handle, and post should still appear in the timeline.',
    ],
  },
  {
    name: 'Scheduler', description: 'Book, reschedule, or cancel interviews and see the remaining slots for each day.',
    port: 3002, source: 'react-scheduler/tree/finish/standalone-app',
  },
  {
    name: 'Jungle Rails', description: 'Browse the Rails storefront, fill a cart, and place a demo order.',
    port: 3005, source: 'jungle-rails', story: 'jungle-rails',
    steps: [
      'Browse the catalog, select a category, and open a product.',
      'Add a product to your cart, then create an account or sign in.',
      'Place a demo order and check the receipt in your order history.',
    ],
    setup: 'The NUC preview uses SQLite and demo checkout. The fork’s README explains how to run PostgreSQL and Stripe sandbox checkout.',
  },
];

export default { title: 'Web Development/Projects', parameters: { layout: 'fullscreen' } };

function ProjectLinks({ project, showGuide = false }) {
  const { name, port, source, story } = project;
  return (
    <div className="course-project-links">
      <a href={`http://127.0.0.1:${port}/`} target="_blank" rel="noreferrer" aria-label={`Open ${name} demo`}>Open demo</a>
      <a href={`https://github.com/XxCryptoNightxX/${source}`} target="_blank" rel="noreferrer" aria-label={`View ${name} on GitHub`}>GitHub</a>
      {showGuide && story && (
        <a href={`./?path=/story/web-development-projects--${story}`} target="_top" aria-label={`Open ${name} in Storybook`}>Storybook guide</a>
      )}
    </div>
  );
}

export const Catalog = () => (
  <main className="course-catalog">
    <h1>Lighthouse Labs Web Development</h1>
    <p>Live demos run on the NUC. GitHub links open the project branches and setup guides.</p>
    <ul className="course-projects">
      {projects.map((project) => (
        <li className="course-project" key={project.name}>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
          <ProjectLinks project={project} showGuide />
        </li>
      ))}
    </ul>
  </main>
);

function ProjectGuide({ story }) {
  const { steps, setup, ...project } = projects.find((item) => item.story === story);
  return (
    <main className="course-catalog course-guide">
      <a href="./?path=/story/web-development-projects--catalog" target="_top">All Web Development projects</a>
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <ProjectLinks project={project} />
      <h2>Try it on the NUC</h2>
      <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      {setup && <p>{setup}</p>}
    </main>
  );
}

export const Tweeter = () => <ProjectGuide story="tweeter" />;
export const JungleRails = () => <ProjectGuide story="jungle-rails" />;
