# Interview Scheduler

A complete personal interview planner built with React and Vite. It runs without a backend and starts with an empty schedule.

After you confirm a backup restoration, the scheduler opens the date and week of its earliest appointment. An empty backup clears the appointments while keeping your selected date and week. Selecting a backup file alone still makes no schedule changes.

## Run locally

Use Node 26 (verified with 26.13.0) and npm 10 or later. The declared engine range also supports Node 22.22.2+ and 24.15+ within those major versions.

```sh
npm ci
npm start
```

Open the localhost URL printed by Vite. The server binds to 127.0.0.1 by default.

## Use the planner

- Navigate weeks and choose any day, Monday through Sunday. Use **Go to date** to jump directly to a different week.
- Book a one-hour interview at 9, 10, or 11 AM, or 1, 2, 3, or 4 PM.
- Enter the student and interviewer names, plus optional notes. Names are limited to 80 characters and notes to 1,000.
- Edit an appointment to change its details or move it to another available date and time. Use **Discard changes** to exit the form or **Cancel appointment** to free the slot after confirmation.
- See per-day availability and the week's booking total update immediately.
- Export all appointments to a JSON backup. Import validates the file and asks before replacing the current schedule.
- Use keyboard controls, responsive phone/desktop layouts, and live status/error messages.
- Open **How to use the scheduler** above the daily schedule for the in-app guide.

Dates and times follow the device's local time zone; there is no time-zone conversion. A slot can contain one interview. Availability is based on this local planner, not anyone else's calendar.

## Storage and backups

Appointments persist in localStorage and synchronize between tabs on the same browser origin. They are not sent to a server. The origin includes the port, so development, preview, and deployment can each have separate schedules.

This is a personal planner: it does not provide shared multi-user scheduling, authentication, automatic cloud backup, or conflict resolution for simultaneous edits. Clearing site data removes local appointments. Export backups regularly; import replaces the full schedule after confirmation. Imported backups are limited to 2 MB and 10,000 valid appointments. Malformed storage or failed writes show a message; changes remain available in memory for the current visit and can be exported.

## Verify

```sh
npm test
npm run test:security
npm audit
npx playwright install chromium
npm run test:e2e
npm run build-storybook
```

The 15 unit/interaction tests cover buttons, keyboard day selection, availability labels, booking/reloading, validation, editing/cancelling, day/week isolation, backup confirmation, invalid/oversized backups, and storage failures. Playwright checks the built app and Storybook on desktop and mobile, including the glass toolbar’s solid high-contrast fallback and the appointment exercises. Screenshots are saved to test-results. GitHub Actions runs verification on pushes and pull requests.

## Component previews

```sh
npm run storybook
npm run build-storybook
```

Work through the Scheduler stories in this order:

1. **Button** — compare the base, confirm, danger, clickable, and disabled examples from the [official Lighthouse Labs starter](https://github.com/lighthouse-labs/scheduler/blob/master/stories/index.js).
2. **Day List Item** — compare unselected, selected, and full days from this repository’s [earlier course work](https://github.com/XxCryptoNightxX/react-scheduler/blob/a7db51538b0d4278c80bb93a37cc17fca0a3fb87/stories/index.js). Try moving between days in **Week Navigation**.
3. **Appointment** — start with available and booked slots. Then open the create form, validation error, edit form, reschedule, and cancellation confirmation. These previews use the current Scheduler components and sample data.

The static output goes to `storybook-static`. Storybook 11 uses a web approximation of [Apple’s Liquid Glass material](https://developer.apple.com/design/human-interface-guidelines/materials) in the navigation and toolbar. The material switches to solid surfaces when the browser requests reduced transparency, increased contrast, or forced colors.

### Course catalog

Open **Projects → Catalog** to see all six apps. Each project page links to its live GitHub Pages demo and renders the current README from GitHub each time you open the story. The GitHub link also opens the original file. **Course Resources** links to the recovered curriculum, instructor notes, and personal bootcamp notes.

Open **Components** for individual buttons, forms, cards, and workflow states grouped by project. The Scheduler stories render its React components directly. The other project stories use isolated examples with sample data and link to the corresponding application code. Use **Explore components** on a project page to jump into its first example.

### Storybook add-ons

- Open **Components → Interview Scheduler → Button → Docs** for the component’s prop reference.
- Use **Accessibility** to inspect findings, **Interactions** to replay story actions, and **Tests** in the development sidebar to run browser story tests. The repository’s default accessibility mode reports findings for review.
- Use the **Themes** toolbar to switch between Standard and High contrast for the course pages. View LightBnB’s reference screenshot in **Design**.
- Links and Onboarding are configured in [Storybook’s main config](.storybook/main.js). The development server also exposes its Storybook MCP endpoint at `/mcp`.

```sh
npx playwright install chromium
npm run test:stories
```

The React/Vite framework and add-ons use the [Storybook 11 configuration](https://storybook.js.org/docs/get-started/frameworks/react-vite).

## Production build

```sh
npm run build
npm run preview
```

Serve dist over HTTP(S) with any static host. The relative asset base supports hosting under a subdirectory. No backend deployment, accounts, external API, or secrets are required.

The former Create React App, legacy Storybook, and native node-sass dependencies have been replaced. The security check guards against reintroducing the retired tool chain. Storybook 11’s default doc generation removes the old dependency on glob and minimatch.
