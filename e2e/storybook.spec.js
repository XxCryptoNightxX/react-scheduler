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

test('keeps preview menus readable and fills the canvas with the selected background', async ({ page, isMobile }) => {
  await page.goto(`${storybook}/?path=/story/components-quote-generator--empty-collection`);
  const canvas = page.frameLocator('#storybook-preview-iframe');
  await expect(canvas.getByText('Your history is empty.', { exact: false })).toBeVisible();

  if (!isMobile) {
    await page.getByRole('switch', { name: 'Settings' }).click();
    const menu = page.getByRole('dialog', { name: 'Settings' });
    await expect(menu.getByRole('link', { name: 'About your Storybook' })).toBeVisible();
    await expect(menu.locator(':scope > div', { hasText: 'About your Storybook' }))
      .toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await page.keyboard.press('Escape');
  }

  await page.getByRole('button', { name: 'Preview background' }).click();
  const backgrounds = page.getByRole('listbox', { name: 'Preview background' });
  await expect(backgrounds.locator('..')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await backgrounds.getByRole('option', { name: 'dark', exact: true }).click();
  const canvasBody = canvas.locator('body');
  await expect(canvasBody).toHaveCSS('background-color', 'rgb(51, 51, 51)');
  expect(await canvasBody.evaluate((body) => body.getBoundingClientRect().height >= window.innerHeight)).toBe(true);

  await page.getByRole('button', { name: 'Vision filter' }).click();
  const visionFilters = page.getByRole('listbox', { name: 'Vision filter' });
  await expect(visionFilters.locator('..')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await visionFilters.getByRole('option', { name: /Blurred vision/ }).click();
  await expect(canvasBody).toHaveCSS('filter', /blur\(/);
});

test('offers the Design panel only on stories with an attached design', async ({ page, isMobile }) => {
  await page.goto(`${storybook}/?path=/story/web-development-projects--light-bnb`);
  if (isMobile) await page.getByRole('button', { name: 'Open addon panel' }).click();
  await page.getByRole('tab', { name: 'Design (1)' }).click();
  await expect(page.getByRole('tabpanel', { name: 'Design (1)' }).getByRole('button', { name: 'Zoom in' })).toBeVisible();

  await page.goto(`${storybook}/?path=/story/components-quote-generator--empty-collection`);
  const openPanel = page.getByRole('button', { name: 'Open addon panel' });
  if (isMobile && await openPanel.isVisible()) await openPanel.click();
  await expect(page.getByRole('tabpanel', { name: 'Controls' })).toBeVisible();
  await expect(page.getByRole('tab', { name: /^Design/ })).toHaveCount(0);
});

test('opens the story navigation', async ({ page, isMobile }) => {
  const response = await page.request.get(`${storybook}/index.json`);
  const { entries } = await response.json();
  const published = Object.values(entries);
  expect(published[0].id).toBe('web-development-projects--catalog');
  expect(published.filter((entry) => entry.title === 'Projects').map((entry) => entry.name)).toEqual([
    'Catalog', 'Interview Scheduler', 'Quote Generator', 'TinyApp', 'Tweeter', 'Jungle Rails', 'LightBnB', 'Course Resources',
  ]);
  expect(published.map((entry) => entry.title)).not.toContain('React/Projects');
  expect(published.map((entry) => entry.title)).not.toContain('Scheduler/Components');
  const componentGroups = published
    .filter((entry) => entry.type === 'story' && entry.title.startsWith('Components/'))
    .reduce((grouped, entry) => {
      const project = entry.title.split('/')[1];
      grouped[project] = (grouped[project] || 0) + 1;
      return grouped;
    }, {});
  expect(componentGroups).toEqual({
    'Interview Scheduler': 16, 'Quote Generator': 6, TinyApp: 6, Tweeter: 5, 'Jungle Rails': 6, LightBnB: 7,
  });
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

test('opens all six public demos from the project guides', async ({ page }) => {
  const demos = [
    ['Interview Scheduler', 'scheduler', '3002'],
    ['Quote Generator', 'quote-generator', '3000'],
    ['TinyApp', 'tinyapp', '3003'],
    ['Tweeter', 'tweeter', '8080'],
    ['Jungle Rails', 'jungle', '3005'],
    ['LightBnB', 'lightbnb', '3007'],
  ];
  let port;
  await page.route('https://raw.githubusercontent.com/XxCryptoNightxX/**/README.md', (route) =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      contentType: 'text/plain',
      body: [
        `[Run the preview](http://127.0.0.1:${port}/)`,
        `[Local API example](http://localhost:${port}/api/example)`,
      ].join('\n\n'),
    }),
  );
  await page.goto(`${storybook}/?path=/story/web-development-projects--catalog`);
  const canvas = page.frameLocator('#storybook-preview-iframe');
  for (const [name, path, localPort] of demos) {
    port = localPort;
    const expected = `https://xxcryptonightxx.github.io/XxCryptoNightxX/${path}/`;
    await canvas.getByRole('link', { name: `Open ${name} in Storybook` }).click();
    await expect(canvas.getByRole('link', { name: `Open ${name} demo` })).toHaveAttribute('href', expected);
    await expect(canvas.getByRole('link', { name: 'Run the preview' })).toHaveAttribute('href', expected);
    await expect(canvas.getByRole('link', { name: 'Local API example' }))
      .toHaveAttribute('href', `http://localhost:${localPort}/api/example`);
    await canvas.getByRole('link', { name: 'Back to project catalog' }).click();
  }
});

test('opens each project from one catalog and loads the full current README', async ({ page }) => {
  const raw = 'https://raw.githubusercontent.com/XxCryptoNightxX/LightBnB_WebApp/refs/heads/master/README.md';
  let loads = 0;
  await page.route(raw, (route) => {
    const failure = ++loads === 1;
    return route.fulfill({
      status: failure ? 503 : 200,
      headers: { 'access-control-allow-origin': '*' },
      contentType: 'text/plain',
      body: failure ? 'Unavailable' : [
        '# LightBnB',
        '',
        '[Build steps](#build-it-step-by-step)',
        '',
        '## Build it step by step',
        '',
        '1. Start from the official starter.',
        '2. Add the schema.',
        '',
        '![A rental listing](docs/listing.png)',
        '',
        '| Field | Purpose |',
        '| --- | --- |',
        '| Nightly rate | Price for one night |',
        '',
        '<script>window.invalidReadme = true</script>',
        '',
        loads === 2 ? 'Finish by testing a booking.' : 'Finish by testing two booking dates.',
      ].join('\n'),
    });
  });
  await page.route('**/LightBnB_WebApp/refs/heads/master/docs/listing.png', (route) =>
    route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>' }),
  );

  await page.goto(`${storybook}/?path=/story/web-development-projects--catalog`);
  const canvas = page.frameLocator('#storybook-preview-iframe');
  await expect(page.getByRole('tab', { name: 'Controls', exact: true })).not.toBeVisible();
  await expect(canvas.getByRole('link', { name: 'Open Interview Scheduler in Storybook' })).toHaveCount(1);
  await expect(canvas.getByRole('link', { name: 'Open Quote Generator in Storybook' })).toHaveCount(1);
  await canvas.getByRole('link', { name: 'Open LightBnB in Storybook' }).click();
  await expect(canvas.getByRole('alert')).toHaveText('The README could not load from GitHub.');
  await canvas.getByRole('button', { name: 'Retry README' }).click();
  await expect(canvas.getByRole('heading', { name: 'LightBnB', exact: true })).toBeVisible();
  await expect(canvas.getByRole('link', { name: 'Open LightBnB demo' }))
    .toHaveAttribute('href', 'https://xxcryptonightxx.github.io/XxCryptoNightxX/lightbnb/');
  await expect(canvas.getByRole('link', { name: 'Read the LightBnB build guide on GitHub' }))
    .toHaveAttribute('href', 'https://github.com/XxCryptoNightxX/LightBnB_WebApp/blob/master/README.md');
  await expect(canvas.getByRole('link', { name: 'Explore components' }))
    .toHaveAttribute('href', './?path=/story/components-lightbnb--search-filters');
  await expect(canvas.getByRole('link', { name: 'Build steps' })).toHaveAttribute('href', '#user-content-build-it-step-by-step');
  await expect(canvas.getByRole('heading', { name: 'Build it step by step' })).toHaveAttribute('id', 'user-content-build-it-step-by-step');
  await expect(canvas.getByRole('cell', { name: 'Price for one night' })).toBeVisible();
  await expect(canvas.getByRole('img', { name: 'A rental listing' }))
    .toHaveAttribute('src', 'https://raw.githubusercontent.com/XxCryptoNightxX/LightBnB_WebApp/refs/heads/master/docs/listing.png');
  await expect(canvas.getByText('Finish by testing a booking.')).toBeVisible();
  await expect(canvas.locator('article script')).toHaveCount(0);
  await canvas.getByRole('link', { name: 'Back to project catalog' }).click();
  await canvas.getByRole('link', { name: 'Lighthouse Labs course resources', exact: true }).click();
  await expect(canvas.getByRole('heading', { name: 'Lighthouse Labs course resources' })).toBeVisible();
  await expect(canvas.getByRole('link', { name: 'Original Lighthouse Labs Web Development curriculum (PDF)' }))
    .toHaveAttribute('href', 'https://xxcryptonightxx.github.io/XxCryptoNightxX/resources/lighthouse-labs-web-development-curriculum.pdf');
  await canvas.getByRole('link', { name: 'Back to project catalog' }).click();
  await canvas.getByRole('link', { name: 'Open LightBnB in Storybook' }).click();
  await expect(canvas.getByText('Finish by testing two booking dates.')).toBeVisible();
});

test('keeps retired catalog and exercise bookmarks usable', async ({ page }) => {
  await page.goto(`${storybook}/?path=/story/react-projects--previews`);
  const canvas = page.frameLocator('#storybook-preview-iframe');
  await expect(canvas.getByRole('heading', { name: 'Project catalog' })).toBeVisible();
  await page.goto(`${storybook}/?path=/story/scheduler-components--days`);
  await canvas.getByRole('button', { name: /Tuesday/ }).click();
  await expect(canvas.getByRole('button', { name: /Tuesday/ })).toHaveAttribute('aria-pressed', 'true');
});

test('opens isolated project components without writing to the demo', async ({ page }) => {
  const demoWrites = [];
  page.on('request', (request) => {
    if (new URL(request.url()).hostname === 'xxcryptonightxx.github.io' && request.method() !== 'GET') {
      demoWrites.push(request.url());
    }
  });
  await page.goto(`${storybook}/?path=/story/web-development-projects--light-bnb`);
  const canvas = page.frameLocator('#storybook-preview-iframe');
  await canvas.getByRole('link', { name: 'Explore components' }).click();
  await canvas.getByLabel('City').fill('Tofino');
  await canvas.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(canvas.getByRole('status')).toHaveText('Showing sample stays in Tofino.');
  await expect(canvas.getByRole('link', { name: 'View implementation on GitHub' }))
    .toHaveAttribute('href', 'https://github.com/XxCryptoNightxX/LightBnB_WebApp/blob/master/public/index.html');
  await page.goto(`${storybook}/?path=/story/components-jungle-rails--sold-out-card`);
  await expect(canvas.getByText('Sold out', { exact: true })).toBeVisible();
  await expect(canvas.getByRole('button', { name: 'Add to cart', exact: true })).toHaveCount(0);
  expect(demoWrites).toEqual([]);
});
