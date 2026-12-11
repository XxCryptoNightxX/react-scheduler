import React from 'react';
import { GitHubReadme } from './GitHubReadme.jsx';
import './WebDevelopmentProjects.css';

const projects = [
  {
    id: 'interview-scheduler',
    name: 'Interview Scheduler',
    description: 'Book or move an interview and track availability across the week.',
    port: 3002,
    repository: 'react-scheduler',
  },
  {
    id: 'quote-generator',
    name: 'Quote Generator',
    description: 'Discover quotes, copy them, or save a collection of favorites.',
    port: 3000,
    repository: 'quote-generator',
  },
  {
    id: 'tiny-app',
    name: 'TinyApp',
    description: 'Shorten a URL, update its destination, and count visits from your dashboard.',
    port: 3003,
    repository: 'tinyapp',
  },
  {
    id: 'tweeter',
    name: 'Tweeter',
    description: 'Publish short posts with a saved profile and see them appear instantly.',
    port: 3004,
    repository: 'tweeter',
  },
  {
    id: 'jungle-rails',
    name: 'Jungle Rails',
    description: 'Browse a storefront, manage a cart, and trace a demo order to its receipt.',
    port: 3005,
    repository: 'jungle-rails',
    branch: 'finish/jungle',
  },
  {
    id: 'light-bnb',
    name: 'LightBnB',
    description: 'Find or host a rental, book a stay, and review it after checkout.',
    port: 3007,
    repository: 'LightBnB_WebApp',
  },
];

export default {
  id: 'web-development-projects',
  title: 'Projects',
  parameters: { layout: 'fullscreen' },
};

function projectStory(id) {
  return './?path=/story/web-development-projects--' + id;
}

export const Catalog = () => (
  <main className="course-catalog">
    <h1>Project catalog</h1>
    <p>Choose a project to open its demo and GitHub build guide.</p>
    <ul className="course-projects">
      {projects.map(({ id, name, description }) => (
        <li className="course-project" key={id}>
          <a href={projectStory(id)} target="_top" aria-label={'Open ' + name + ' in Storybook'}>
            <h2>{name}</h2>
            <p>{description}</p>
          </a>
        </li>
      ))}
    </ul>
    <p><a href={projectStory('course-resources')} target="_top">Lighthouse Labs course resources</a></p>
  </main>
);

function ProjectGuide({ id }) {
  const { name, port, repository, branch = 'master' } = projects.find((project) => project.id === id);
  const source = 'https://github.com/XxCryptoNightxX/' + repository + '/blob/' + branch + '/README.md';
  const raw = 'https://raw.githubusercontent.com/XxCryptoNightxX/' + repository + '/refs/heads/' + branch + '/README.md';
  return (
    <main className="course-catalog course-guide">
      <a href={projectStory('catalog')} target="_top">Back to project catalog</a>
      <div className="course-project-links">
        <a href={'http://127.0.0.1:' + port + '/'} target="_blank" rel="noreferrer"
          aria-label={'Open ' + name + ' demo'}>Open demo on the NUC</a>
        <a href={source} target="_blank" rel="noreferrer"
          aria-label={'Read the ' + name + ' build guide on GitHub'}>Open README on GitHub</a>
      </div>
      <GitHubReadme key={raw} name={name} source={source} raw={raw} />
    </main>
  );
}

export const InterviewScheduler = () => <ProjectGuide id="interview-scheduler" />;
export const QuoteGenerator = () => <ProjectGuide id="quote-generator" />;
export const TinyApp = { name: 'TinyApp', render: () => <ProjectGuide id="tiny-app" /> };
export const Tweeter = () => <ProjectGuide id="tweeter" />;
export const JungleRails = () => <ProjectGuide id="jungle-rails" />;
export const LightBnb = {
  name: 'LightBnB',
  render: () => <ProjectGuide id="light-bnb" />,
  parameters: {
    design: {
      type: 'image',
      url: 'https://raw.githubusercontent.com/XxCryptoNightxX/LightBnB_WebApp/f95b4dfdb51e4b2a185f0485664d111e3a7c255b/docs/lightbnb-preview.png',
    },
  },
};

export const CourseResources = () => (
  <main className="course-catalog course-guide">
    <a href={projectStory('catalog')} target="_top">Back to project catalog</a>
    <h1>Lighthouse Labs course resources</h1>
    <p>The full Compass course for Guillaume’s cohort hasn’t been recovered.</p>
    <ul>
      <li>
        <a href="http://127.0.0.1:3006/assets/web-development-curriculum.pdf" target="_blank" rel="noreferrer">Official Web Development curriculum outline (PDF)</a>
        {' '}— the recovered Lighthouse Labs brochure served from the NUC.
      </li>
      <li>
        <a href="https://github.com/andydlindsay/lectures#web-immersive-lectures" target="_blank" rel="noreferrer">Andy Lindsay’s Web Immersive lecture notes</a>
        {' '}— week-by-week instructor notes. See Week 5 for SQL, database design, and querying PostgreSQL from an app.
      </li>
      <li>
        <a href="https://github.com/XxCryptoNightxX/lighthouse-web-notes" target="_blank" rel="noreferrer">Guillaume’s 2020 bootcamp notes</a>
        {' '}— personal notes beginning in Week 1.
      </li>
    </ul>
  </main>
);
