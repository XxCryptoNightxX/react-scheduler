import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Scheduler Storybook',
    brandUrl: './?path=/story/scheduler-button--base',
    brandTarget: '_self',
    fontBase: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    colorPrimary: '#235bac',
    colorSecondary: '#235bac',
    appBg: 'transparent',
    appContentBg: '#f8fafc',
    appPreviewBg: '#f6f7f2',
    appBorderColor: '#b8c8dc',
    appBorderRadius: 14,
    textColor: '#17283f',
    textMutedColor: '#4b6079',
    barBg: '#e9f1fa',
    barTextColor: '#334e70',
    barSelectedColor: '#174b95',
    barHoverColor: '#174b95',
  }),
});
