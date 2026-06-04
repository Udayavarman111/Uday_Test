# Copilot instructions for this workspace

## What this repository is
- A Playwright automation project using Node.js and Playwright Test.
- Primary test code lives in `tests/Assignment`.
- Page objects are organized under `page-objects/`.
- Reporting includes HTML output plus Allure results in `allure-results/`.

## Primary commands
- `npm ci` — install dependencies consistently.
- `npx playwright test` — run the full Playwright suite locally.
- `npm run Smoke_Test` — run tests tagged `@smoke`.
- `npm run Smoke_Test_List` — list tests tagged `@smoke`.
- `npm run Sanity_Test` — run tests tagged `@sanity`.

## Project-specific conventions
- `playwright.config.js` is the source of truth for test settings.
- Current active `testDir` is `./tests/Assignment`.
- Environment variables are loaded from `.env` via `dotenv`.
- Playwright is configured with `trace: 'on'`, `screenshot: 'on'`, `video: 'on'`, and `headless: false`.
- CI forbids `test.only` with `forbidOnly: !!process.env.CI`.
- Only one browser project is enabled (`chrome`). Other browser projects are present but commented out.

## CI / workflow
- GitHub Actions workflow: `.github/workflows/playwright.yml`.
- CI installs dependencies with `npm ci`, installs Playwright browsers with `npx playwright install --with-deps`, and runs `npx playwright test`.
- Playwright reports are uploaded from `playwright-report/`.

## Where to look first
- `playwright.config.js` for configuration and runtime behavior.
- `package.json` for available scripts and dependencies.
- `tests/Assignment` for existing tests.
- `page-objects/` for reusable object model classes.

## How to contribute helpfully
- Keep answers focused on Playwright/Test automation and this repo’s current structure.
- Prefer using existing config values rather than introducing new defaults.
- If recommending a new script or test location, mention `playwright.config.js` must be updated when `testDir` changes.
- Do not assume there is a `README.md` or additional docs beyond the repo files.

## Example prompts
- "Add a new Playwright test under `tests/Assignment` that logs in and verifies the dashboard page."
- "Explain how to run smoke tests in this repository."
- "Update `package.json` to add a `test` script that runs all Playwright tests."
