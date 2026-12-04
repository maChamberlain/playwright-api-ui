# playwright-api-ui

UI and API tests for [automationexercise.com](https://automationexercise.com), written in TypeScript with [Playwright](https://playwright.dev).

UI tests run in Chromium, Firefox and WebKit. API tests do not need a browser and run once. The API tests cover APIs 1-6 from the site's [API list](https://automationexercise.com/api_list).

## Project structure

| Folder | Contents |
|---|---|
| `tests/ui` | UI tests |
| `tests/api` | API tests and the product schema |
| `pages` | Page objects |
| `components` | Reusable parts of pages |
| `api` | API clients |
| `fixtures` | Playwright fixtures that supply page objects and API clients to tests |

## Setup

```bash
npm install
npx playwright install
```

## Scripts

| Command | What it does |
|---|---|
| `npm test` | Runs all tests |
| `npm run test:ui` | Opens Playwright's interactive UI mode, where you can pick and run any test (UI or API) |
| `npm run test:headed` | Runs all tests with the browser windows visible |
| `npm run test:debug` | Runs tests step by step with the Playwright Inspector |
| `npm run test:api` | Runs all API tests |
| `npm run test:negative` | Runs all negative tests (API and UI) |
| `npm run test:negative:api` | Runs only the negative API tests |
| `npm run test:negative:ui` | Runs only the negative UI tests, in all three browsers |
| `npm run test:e2e` | Runs all UI tests in Chromium, Firefox and WebKit |
| `npm run lint` | Checks the code with ESLint |
| `npm run lint:fix` | Fixes the lint problems ESLint can fix automatically |
| `npm run report` | Opens the HTML report from the last test run |
| `npm run typecheck` | Checks TypeScript types without producing any files |

## Tagging negative tests

The negative test scripts select tests by tag:

- Negative API tests are tagged `@negative` and `@api`, and live in `tests/api/negative.api.spec.ts`.
- Negative UI tests are tagged `@negative` and `@ui`, and live in `tests/ui/negative.spec.ts`.

## Continuous integration

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on pull requests to `main` and on pushes to `main`:

1. **Lint:** ESLint and the type check
2. **API tests:** run if linting passes
3. **UI tests:** run if the API tests pass
4. **Test report:** merges the results into one HTML report and adds a summary to the run page

Each run has the HTML report attached as the `html-report` artifact. Pushes to `main` also publish it to GitHub Pages, which must be enabled once under **Settings > Pages > Source: GitHub Actions**.

## TypeScript versions

The type check uses TypeScript 7 (installed as `@typescript/native`). The `typescript` package points to TypeScript 6 because the ESLint TypeScript plugin does not support version 7 yet.

## Note

The tests run against a shared public site that sometimes returns a 503 "queue full" error, so failed tests are retried and parallelism is kept low.
