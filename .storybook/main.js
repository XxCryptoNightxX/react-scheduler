import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  stories: ['../stories/**/*.stories.jsx'],
  framework: '@storybook/react-vite',
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
    '@storybook/addon-themes',
    '@storybook/addon-links',
    '@storybook/addon-designs',
    '@storybook/addon-onboarding',
    '@storybook/addon-mcp',
  ],
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  storySorts: [
    {
      order: [
        'Projects', ['Catalog', 'Interview Scheduler', 'Quote Generator', 'TinyApp', 'Tweeter', 'Jungle Rails', 'LightBnB', 'Course Resources'],
        'Components', [
          'Interview Scheduler', ['Button', 'Day List Item', 'Week Navigation', 'Appointment'],
          'Quote Generator', 'TinyApp', 'Tweeter', 'Jungle Rails', 'LightBnB',
        ],
      ],
    },
  ],
});
