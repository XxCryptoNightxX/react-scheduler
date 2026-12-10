import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';

test('books, edits, reloads, cancels, and restores a backup', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('button', { name: /Monday/ }).click();
  const otherTab = await page.context().newPage();
  await otherTab.goto('/');
  await otherTab.getByRole('button', { name: /Monday/ }).click();
  const slot = page.getByRole('article', { name: 'Appointment at 9:00 AM' });
  await slot.getByRole('button', { name: /Book an interview/ }).click();
  await page.getByLabel('Student name').fill('Taylor Example');
  await page.getByLabel('Interviewer', { exact: true }).fill('Morgan Example');
  await page.getByLabel(/Notes/).fill('Portfolio review and a conversation about next steps.');
  await page.getByRole('button', { name: 'Save appointment' }).click();
  await expect(page.getByRole('button', { name: /Monday/ })).toContainText('6 spots remaining');
  await expect(otherTab.getByRole('heading', { name: 'Taylor Example' })).toBeVisible();
  await otherTab.close();
  await slot.getByRole('button', { name: 'Edit appointment' }).click();
  await page.getByLabel('Student name').fill('Taylor Updated');
  await page.getByRole('button', { name: 'Save appointment' }).click();
  await page.reload();
  await page.getByRole('button', { name: /Monday/ }).click();
  await expect(slot.getByRole('heading', { name: 'Taylor Updated' })).toBeVisible();
  await page.getByRole('button', { name: /Tuesday/ }).click();
  await expect(page.getByText('Taylor Updated')).toHaveCount(0);
  await page.getByRole('button', { name: /Monday/ }).click();
  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export backup ↗' }).click();
  const download = await downloaded;
  const backupPath = await download.path();
  const backup = JSON.parse(await fs.readFile(backupPath, 'utf8'));
  expect(Object.values(backup.appointments)[0].student).toBe('Taylor Updated');
  await slot.getByRole('button', { name: 'Cancel appointment' }).click();
  await page.getByRole('button', { name: 'Keep appointment' }).click();
  await expect(slot.getByRole('heading', { name: 'Taylor Updated' })).toBeVisible();
  await slot.getByRole('button', { name: 'Cancel appointment' }).click();
  await page.getByRole('button', { name: 'Confirm cancellation' }).click();
  await expect(slot.getByRole('button', { name: /Book an interview/ })).toBeVisible();
  await page
    .getByLabel('Import backup file')
    .setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(backup)),
    });
  await expect(page.getByRole('heading', { name: 'Restore 1 appointment?' })).toBeVisible();
  await expect(page.getByText('Taylor Updated')).toHaveCount(0);
  await page.getByRole('button', { name: 'Replace with backup' }).click();
  await expect(slot.getByRole('heading', { name: 'Taylor Updated' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({
    path: `test-results/scheduler-${testInfo.project.name}.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test('jumps to a date and moves an appointment without taking a booked slot', async ({ page }) => {
  await page.goto('/');
  await page.getByText('How to use the scheduler').click();
  await expect(page.getByText('Pick a day from the week or use Go to date.')).toBeVisible();
  await page.getByLabel('Go to date').fill('2031-05-12');

  const originalSlot = page.getByRole('article', { name: 'Appointment at 9:00 AM' });
  await originalSlot.getByRole('button', { name: /Book an interview/ }).click();
  await page.getByLabel('Student name').fill('Moving Interview');
  await page.getByLabel('Interviewer', { exact: true }).fill('Morgan Example');
  await page.getByRole('button', { name: 'Save appointment' }).click();
  await page.getByLabel('Go to date').fill('2031-05-20');
  await originalSlot.getByRole('button', { name: /Book an interview/ }).click();
  await page.getByLabel('Student name').fill('Existing Interview');
  await page.getByLabel('Interviewer', { exact: true }).fill('Morgan Example');
  await page.getByRole('button', { name: 'Save appointment' }).click();

  await page.getByLabel('Go to date').fill('2031-05-12');
  await originalSlot.getByRole('button', { name: 'Edit appointment' }).click();
  await page.getByLabel('Appointment date').fill('2031-05-20');
  await expect(page.getByRole('option', { name: '9:00 AM · booked' })).toBeDisabled();
  await page.getByLabel('Appointment time').selectOption('10:00');
  await page.getByRole('button', { name: 'Save appointment' }).click();
  await expect(page.getByLabel('Go to date')).toHaveValue('2031-05-20');
  const newSlot = page.getByRole('article', { name: 'Appointment at 10:00 AM' });
  await expect(newSlot.getByRole('heading', { name: 'Moving Interview' })).toBeVisible();
  await expect(originalSlot.getByRole('heading', { name: 'Existing Interview' })).toBeVisible();
  await page.reload();
  await page.getByLabel('Go to date').fill('2031-05-20');
  await expect(newSlot.getByRole('heading', { name: 'Moving Interview' })).toBeVisible();
  await page.getByLabel('Go to date').fill('2031-05-12');
  await expect(originalSlot.getByRole('button', { name: /Book an interview/ })).toBeVisible();
});
