# Playwright Tests

[![Playwright Tests](https://github.com/yankuzin/PlaywrightTests/actions/workflows/trigger-tests.yml/badge.svg)](https://github.com/yankuzin/PlaywrightTests/actions/workflows/trigger-tests.yml)

UI and API test automation in TypeScript with [Playwright](https://playwright.dev). The suite runs in GitHub Actions on every push and pull request, and every run keeps an HTML report.

Both targets are public practice sites, so anyone can clone the repo and run it:

- **UI:** [Sauce Demo](https://www.saucedemo.com), a demo web shop
- **API:** [Restful Booker](https://restful-booker.herokuapp.com), a demo hotel-booking REST API

## What it covers

| Area | Tests |
| --- | --- |
| Login | Valid login, locked-out user, wrong password, empty form |
| Product list | Sorting by price and name, cart badge on add and remove |
| Checkout | Full order for two items with the order total checked, required fields |
| REST API | Auth, create, read, update and delete a booking, plus refused requests without a token and with bad credentials |

## How it's built

- **Page Object Model:** one class per page in `pages/`, so tests read as user steps and selectors live in one place.
- **Custom fixtures:** `tests/fixtures.ts` hands each test ready page objects and a `loggedIn` fixture that starts on the product list.
- **Stable selectors:** `getByTestId` with the site's `data-test` attributes, no XPath.
- **Web-first assertions:** `toHaveURL`, `toHaveText` and `toHaveCount` wait on their own, with no fixed sleeps.
- **Two projects:** `api` runs the REST tests without a browser, and `chromium` runs the UI tests.
- **Failure evidence:** retries on CI, a trace on the first retry, and a screenshot and video for every failed test.

```
.
├── .github/workflows/trigger-tests.yml   # CI pipeline
├── pages/                                # page objects
├── tests/
│   ├── api/booking.api.spec.ts           # REST API tests
│   ├── data/users.ts                     # demo accounts
│   ├── fixtures.ts                       # custom fixtures
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   └── checkout.spec.ts
└── playwright.config.ts
```

## Running locally

```bash
npm ci
npx playwright install chromium
npm test                 # everything
npm run test:api         # API tests only
npm run test:ui          # UI tests only
npm run test:headed      # watch the browser tests run
npm run report           # open the last HTML report
```

Point the suite at another environment with `UI_BASE_URL` or `API_BASE_URL`.

## CI pipeline

The workflow in `.github/workflows/trigger-tests.yml`:

1. installs dependencies with an npm cache,
2. installs Chromium, with a 10-minute limit,
3. runs the API tests, then the UI tests,
4. annotates failures directly on the pull request,
5. uploads the HTML report as a build artifact for 30 days.

It runs with read-only repository permissions and cancels an older run when a newer commit arrives on the same branch.
