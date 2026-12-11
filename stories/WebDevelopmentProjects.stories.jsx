import React from 'react';
import { GitHubReadme } from './GitHubReadme.jsx';
import './WebDevelopmentProjects.css';

const demoBase = 'https://xxcryptonightxx.github.io/XxCryptoNightxX/';
const isLocalStorybook = typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

const projects = [
  {
    id: 'interview-scheduler',
    name: 'Interview Scheduler',
    description: 'Book or move an interview and track availability across the week.',
    demoPath: 'scheduler',
    localPreviewPorts: ['3002'],
    repository: 'react-scheduler',
    firstComponent: 'scheduler-button--base',
  },
  {
    id: 'quote-generator',
    name: 'Quote Generator',
    description: 'Discover quotes, copy them, or save a collection of favorites.',
    demoPath: 'quote-generator',
    localPreviewPorts: ['3000'],
    repository: 'quote-generator',
    firstComponent: 'components-quote-generator--featured-quote',
  },
  {
    id: 'tiny-app',
    name: 'TinyApp',
    description: 'Shorten a URL, update its destination, and count visits from your dashboard.',
    demoPath: 'tinyapp',
    localPreviewPorts: ['3003'],
    repository: 'tinyapp',
    firstComponent: 'components-tinyapp--sign-in',
  },
  {
    id: 'tweeter',
    name: 'Tweeter',
    description: 'Publish short posts with a saved profile and see them appear instantly.',
    demoPath: 'tweeter',
    localPreviewPorts: ['3004', '8080'],
    repository: 'tweeter',
    firstComponent: 'components-tweeter--compose-post',
  },
  {
    id: 'jungle-rails',
    name: 'Jungle Rails',
    description: 'Browse a storefront, manage a cart, and trace a demo order to its receipt.',
    demoPath: 'jungle',
    localPreviewPorts: ['3005'],
    repository: 'jungle-rails',
    branch: 'finish/jungle',
    firstComponent: 'components-jungle-rails--category-filter',
  },
  {
    id: 'light-bnb',
    name: 'LightBnB',
    description: 'Find or host a rental, book a stay, and review it after checkout.',
    demoPath: 'lightbnb',
    localPreviewPorts: ['3007'],
    repository: 'LightBnB_WebApp',
    firstComponent: 'components-lightbnb--search-filters',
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
  const { name, demoPath, localPreviewPorts, repository, firstComponent, branch = 'master' } =
    projects.find((project) => project.id === id);
  const demoUrl = new URL(demoPath + '/', demoBase).href;
  const source = 'https://github.com/XxCryptoNightxX/' + repository + '/blob/' + branch + '/README.md';
  const raw = 'https://raw.githubusercontent.com/XxCryptoNightxX/' + repository + '/refs/heads/' + branch + '/README.md';
  return (
    <main className="course-catalog course-guide">
      <a href={projectStory('catalog')} target="_top">Back to project catalog</a>
      <div className="course-project-links">
        <a href={demoUrl} target="_blank" rel="noreferrer"
          aria-label={'Open ' + name + ' demo'}>Open live demo</a>
        <a href={source} target="_blank" rel="noreferrer"
          aria-label={'Read the ' + name + ' build guide on GitHub'}>Open README on GitHub</a>
        <a href={'./?path=/story/' + firstComponent} target="_top">Explore components</a>
      </div>
      <GitHubReadme key={raw} name={name} source={source} raw={raw} demoUrl={demoUrl} localPreviewPorts={localPreviewPorts} />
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
      disable: false,
      type: 'image',
      url: 'https://raw.githubusercontent.com/XxCryptoNightxX/LightBnB_WebApp/0f0d5df2279cf7cc72b80aff8e7b38de0462e63a/docs/lightbnb-preview.png',
    },
  },
};

export const CourseResources = () => (
  <main className="course-catalog course-guide">
    <a href={projectStory('catalog')} target="_top">Back to project catalog</a>
    <h1>Lighthouse Labs course resources</h1>
    <p>The full Compass course for Guillaume’s cohort hasn’t been recovered.</p>
    <ul>
      {isLocalStorybook && (
        <li>
          <a href="http://127.0.0.1:3006/assets/web-development-curriculum.pdf" target="_blank" rel="noreferrer">Official Web Development curriculum outline (PDF)</a>
          {' '}— the recovered Lighthouse Labs brochure served from the NUC.
        </li>
      )}
      <li>
        <a href="https://19606064.fs1.hubspotusercontent-na1.net/hubfs/19606064/Web_Flex_Curriculum.pdf" target="_blank" rel="noreferrer">Lighthouse Labs Web Development Flex curriculum (PDF)</a>
        {' '}— the published outline for the Flex program.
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
