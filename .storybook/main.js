export default {
  stories: ['../stories/**/*.stories.jsx'],
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  storySorts: [
    { order: ['Scheduler', ['Button', 'Day List Item', 'Components', 'Appointment'], 'React', 'Web Development'] },
  ],
};
