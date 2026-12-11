import { expect, test } from '@playwright/test';

const storybook = 'http://127.0.0.1:4175';

test('opens the Storybook manager and switches glass to a solid surface', async ({ page }) => {
  await page.goto(`${storybook}/?path=/story/scheduler-button--base`);
  const canvas = page.frameLocator('#storybook-preview-iframe');
  await expect(canvas.getByRole('button', { name: 'Base', exact: true })).toBeVisible();

  const toolbar = page.getByTestId('sb-preview-toolbar');
  await expect(toolbar).toHaveCSS('backdrop-filter', 'blur(14px) saturate(1.3)');
  await page.emulateMedia({ contrast: 'more' });
  await expect(toolbar).toHaveCSS('backdrop-filter', 'none');
  await expect(toolbar).toHaveCSS('background-color', 'rgb(234, 241, 250)');
});

test('opens the story navigation', async ({ page, isMobile }) => {
  const response = await page.request.get(`${storybook}/index.json`);
  const { entries } = await response.json();
  expect(Object.values(entries).slice(0, 5).map((entry) => entry.title)).toEqual(
    Array(5).fill('Scheduler/Button'),
  );
  await page.goto(`${storybook}/?path=/story/scheduler-button--base`);
  if (isMobile) await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByText('Day List Item', { exact: true })).toBeVisible();
});

test('runs the appointment validation and rescheduling exercises', async ({ page }) => {
  await page.goto(`${storybook}/iframe.html?id=scheduler-appointment--validation-error&viewMode=story`);
  await expect(page.getByRole('alert')).toHaveText('Enter a student name and an interviewer.');

  await page.goto(`${storybook}/iframe.html?id=scheduler-appointment--reschedule&viewMode=story`);
  await expect(page.getByRole('option', { name: /10:00 AM.*booked/ })).toBeDisabled();
  await page.getByLabel('Appointment time').selectOption('11:00');
  await page.getByRole('button', { name: 'Save appointment' }).click();
  await expect(page.getByRole('article', { name: 'Appointment at 11:00 AM' })).toBeVisible();
});
