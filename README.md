# Interview Scheduler

After you confirm a backup restoration, the scheduler opens the date and week of its earliest appointment. An empty backup clears the appointments while keeping your selected date and week. Selecting a backup file alone still makes no schedule changes.

<!-- modernized-demo:start -->
## Try the modernized live demo

[**Open Interview Scheduler →**](https://xxcryptonightxx.github.io/XxCryptoNightxX/scheduler/) · [All eight demos](https://xxcryptonightxx.github.io/XxCryptoNightxX/) · [Demo source branch](https://github.com/XxCryptoNightxX/react-scheduler/tree/storybook/course-exercises)

A calmer workspace for planning interviews, with a responsive week selector and clear appointment cards.

- Book, edit, reschedule, and cancel one-hour interviews.
- Jump to a date, check available slots, and export or import a schedule backup.
- Explore fictional appointments on desktop or mobile; changes stay in your browser.

**Try it:** Open a sample interview, move it to another available time, and reload to check your saved schedule.

No account is needed for the hosted demo. Demo activity is saved in your browser.

The live edition includes the portfolio’s responsive styling and project switcher. These additions are applied by the [portfolio build](https://github.com/XxCryptoNightxX/XxCryptoNightxX/tree/main/demos); a source-only local checkout may look different. The existing setup guide below covers the source application.
<!-- modernized-screenshots:start -->
### Modernized demo screenshots

Captured from the live portfolio demo in December 2026 using sample/demo data. Click an image to open the app.

<a href="https://xxcryptonightxx.github.io/XxCryptoNightxX/scheduler/"><img src="docs/modernized-demo-desktop.jpg" width="960" alt="Interview Scheduler desktop workspace with weekly availability and booking controls"></a>

<details>
<summary>See the mobile layout</summary>

<a href="https://xxcryptonightxx.github.io/XxCryptoNightxX/scheduler/"><img src="docs/modernized-demo-mobile.jpg" width="320" alt="Interview Scheduler mobile appointment cards with a fictional booked interview"></a>

</details>
<!-- modernized-screenshots:end -->

<!-- modernized-demo:end -->

![JavaScript](https://img.shields.io/badge/JavaScript-725900?style=flat-square&logo=javascript&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6248B5?style=flat-square&logo=vite&logoColor=white) ![Storybook](https://img.shields.io/badge/Storybook-C62868?style=flat-square&logo=storybook&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-466900?style=flat-square&logo=vitest&logoColor=white) ![Playwright](https://img.shields.io/badge/Playwright-286A3C?style=flat-square&logo=playwright&logoColor=white)

Book and reschedule one-hour interviews, see which slots are open, and export your schedule as a backup.

[Quick start](#quick-start) · [Build it step by step](#build-it-step-by-step) · [Storybook](#storybook) · [Tests and deployment](#tests-and-deployment)

<img src="docs/scheduler-desktop.png" width="780" alt="Desktop Scheduler showing weekly availability, a booked interview, and the next available slot">

<details>
<summary>See the mobile layout</summary>

<img src="docs/scheduler-mobile.png" width="350" alt="Mobile Scheduler showing the week selector, backup controls, and a sample interview">

</details>

The screenshots use sample appointments from the browser tests. A new schedule opens empty.

## Case study

[![Open the live Scheduler demo. Maya’s sample interview moves from 10:00 AM to 9:00 AM.](docs/scheduler-reschedule.gif)](https://xxcryptonightxx.github.io/XxCryptoNightxX/scheduler/)

I turned a Lighthouse Labs exercise into a standalone React app for booking and moving interviews. The rescheduling form disables occupied slots, and the app checks availability again before saving. Bookings stay in the browser and can be exported as a JSON backup. I used Storybook to exercise the available, booked, and rescheduling states.

## Quick start

Use Node.js 26 and npm 10 or later. The [package engines](package.json) also list the supported Node.js 22 and 24 versions.

```sh
git clone https://github.com/XxCryptoNightxX/react-scheduler.git
cd react-scheduler
npm ci
npm start
```

Open the localhost URL Vite prints. If you’re using the NUC, [open the running Scheduler preview](http://127.0.0.1:3002/).

## Build it step by step

This guide follows the implementation in this repository. The [Lighthouse Labs Scheduler starter](https://github.com/lighthouse-labs/scheduler) provides the original coursework context.

### 1. Model a week and its appointment slots

Start in [`src/model.js`](src/model.js). Use local dates to find Monday, list seven days, and define the seven one-hour start times. Key an appointment by date and time so that Monday at 9 AM and Tuesday at 9 AM use separate records.

**Checkpoint.** Confirm that the 9 AM slot on each day is independent and that **Go to date** opens the week containing the selected date.

### 2. Render the week, the selected day, and its availability

In [`Application.jsx`](src/components/Application.jsx), hold the selected date and render [the day list](src/components/DayList.jsx). Give each day its own availability count and show the corresponding slots. Keep the booked count derived from appointments so the list and schedule update together.

**Checkpoint.** Move backward and forward a week, use **This week** to return, and switch days with the keyboard.

### 3. Build the booking form and booked card

Use [the Appointment component](src/components/Appointment/index.jsx) for the open slot, form, and saved card. Collect a student and interviewer, allow optional notes, and trim the required fields before saving. Names accept up to 80 characters and notes accept up to 1,000.

**Checkpoint.** Open **Book an interview**, try submitting blank names, then save a valid booking. The slot should change to **Booked** and the day’s available count should drop by one.

### 4. Edit, move, or cancel an interview

Reuse the booking form to update the details. When moving an appointment, keep it intact until the destination date and time pass validation and the slot is free. Use an explicit confirmation before cancelling.

**Checkpoint.** Edit a booking and move it to a different day. Verify the original slot reopened and the new one is booked. Try moving it onto a slot that already has an interview, then cancel a booking and verify that slot reopens.

### 5. Save locally and round-trip a backup

Connect the schedule to [`usePersistentState.js`](src/usePersistentState.js). Save validated appointments to `localStorage`, listen for storage changes from other tabs on the same origin, and use [the model’s backup helpers](src/model.js) for JSON export and import.

**Checkpoint.** Export a backup, cancel a sample booking, then import the backup and confirm replacement. Reload and check that the restored interview is still there.

```mermaid
flowchart LR
  Date["Select a date"] --> Slot["Choose an available slot"]
  Slot --> Form["Enter interview details"]
  Form --> Save["Validate and save"]
  Save --> Week["Update availability"]
  Save --> Storage["Save locally or export JSON"]
```

> [!NOTE]
> The schedule is personal. Availability reflects this planner’s own bookings. Dates use the device’s local time zone, and each browser origin, including its port, stores its own schedule. Import replaces the full schedule after confirmation. Backup files can contain up to 10,000 appointments and must be at most 2 MB. Export a backup before clearing site data.

## Storybook

```sh
npm run storybook
```

Start with **Scheduler → Components**. Compare Buttons, change the selection in Days, save a sample interview in Booking, and inspect the finished card in Booked. These component examples use their own sample state.

The [course exercises branch](https://github.com/XxCryptoNightxX/react-scheduler/tree/storybook/course-exercises#readme) has the expanded appointment stories, course catalog, and Storybook 11 add-ons. On the NUC, [open the expanded Storybook](http://127.0.0.1:9010/?path=/story/web-development-projects--catalog).

## Tests and deployment

| Command | What it checks or produces |
| --- | --- |
| `npm test` | Date validation, day selection, booking, rescheduling, backups, and storage behavior |
| `npm run test:security` and `npm audit` | Dependency guard and package audit |
| `npx playwright install chromium` then `npm run test:e2e` | Built app workflows in desktop and mobile Chromium |
| `npm run build-storybook` | Static component previews in `storybook-static/` |
| `npm run build` and `npm run preview` | Production build in `dist/` and a local check of that build |

[GitHub Actions](.github/workflows/ci.yml) runs these checks on pushes and pull requests. Serve `dist/` over HTTP(S) on a static host. The project uses relative asset paths for subdirectory hosting.
