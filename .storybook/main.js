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
    { order: ['Scheduler', ['Button', 'Day List Item', 'Components', 'Appointment'], 'React', 'Web Development', ['Projects', ['Catalog', 'Course Resources', '*']]] },
  ],
});
