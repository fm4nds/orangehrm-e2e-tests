# OrangeHRM E2E tests

End-to-end tests for the [OrangeHRM demo](https://opensource-demo.orangehrmlive.com), written with Playwright and JavaScript. They run on Chromium, Firefox and WebKit.

**[See the latest report](https://fm4nds.github.io/orangehrm-e2e-tests/)**, published by GitHub Actions after each run on `main`.

## What is covered

| Area            | Scenarios                                                           |
| --------------- | ------------------------------------------------------------------- |
| Login           | Valid login, required fields, invalid credentials                   |
| Forgot password | Navigation, required field, request sent for the right user, cancel |
| Buzz newsfeed   | Menu navigation, publishing and deleting a post                     |

## Running

```bash
npm install
npx playwright install
cp .env.example .env   # fill in the credentials shown on the demo login page
npm test
```

| Command               | What it does          |
| --------------------- | --------------------- |
| `npm run test:smoke`  | Runs only `@smoke`    |
| `npm run test:ui`     | Opens Playwright UI   |
| `npm run test:report` | Opens the last report |
| `npm run lint`        | Runs ESLint           |

## Decisions

- **One login per run.** `auth.setup.js` logs in once and the other specs reuse the session. Only the login spec goes through the form.
- **Fixtures instead of `beforeEach`.** Each test asks for the page it needs and starts already there.
- **Page objects hold locators and actions, tests hold assertions.** Locators use role, placeholder and text whenever the page allows it.
- **Unique data.** The demo is shared by many people, so each post has its own text, and the test checks and deletes that exact post.
- **No fixed waits.** Tests wait for the screen or the API response.
- **Password reset checks the request, not the final page.** The public demo cannot send emails, so the last page depends on their server.

## Structure

```
tests/
├── auth.setup.js   # logs in and saves the session
├── config/         # environment variables
├── fixtures/       # pages ready to use
├── pages/          # page objects
└── specs/          # tests
```

---

Made by [Amanda Lima](https://fm4nds.github.io/en/), Senior QA Engineer.
