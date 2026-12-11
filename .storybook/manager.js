import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const movedStories = {
  '/story/react-projects--previews': '/story/web-development-projects--catalog',
  '/docs/web-development-projects--docs': '/story/web-development-projects--catalog',
  '/story/scheduler-components--buttons': '/story/scheduler-button--base',
  '/story/scheduler-components--days': '/story/scheduler-week-navigation--choose-a-day',
  '/story/scheduler-components--booking': '/story/scheduler-appointment--available',
  '/story/scheduler-components--booked': '/story/scheduler-appointment--booked',
  '/story/scheduler-day-list-item--clickable': '/story/scheduler-week-navigation--choose-a-day',
};
const currentUrl = new URL(window.location.href);
const newStory = movedStories[currentUrl.searchParams.get('path')];
if (newStory) {
  currentUrl.searchParams.set('path', newStory);
  window.location.replace(currentUrl);
}

addons.setConfig({
  layoutCustomisations: {
    showPanel({ storyId }, defaultValue) {
      return storyId === 'web-development-projects--catalog' ||
        storyId === 'web-development-projects--course-resources' ? false : defaultValue;
    },
  },
  theme: create({
    base: 'light',
    brandTitle: 'Project Storybook',
    brandUrl: './?path=/story/web-development-projects--catalog',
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
