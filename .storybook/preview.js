import { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/index.css';

export default {
  decorators: [
    withThemeByDataAttribute({
      themes: { Standard: 'standard', 'High contrast': 'high-contrast' },
      defaultTheme: 'Standard',
      attributeName: 'data-course-theme',
    }),
  ],
  parameters: {
    layout: 'padded',
    a11y: { test: 'todo' },
    design: { disable: true },
  },
};
