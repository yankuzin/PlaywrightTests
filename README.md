# Playwright Tests

[![Playwright Tests](https://github.com/yankuzin/PlaywrightTests/actions/workflows/trigger-tests.yml/badge.svg)](https://github.com/yankuzin/PlaywrightTests/actions/workflows/trigger-tests.yml)

End-to-end and API tests for a real estate website, written in TypeScript with [Playwright](https://playwright.dev). The suite runs in GitHub Actions on every push and pull request, and every run keeps an HTML report.

## What it covers

| Area | Tests |
| --- | --- |
| API smoke checks | Each main page answers with HTTP 200 and an HTML page, checked without a browser |
| Navigation | The navbar opens Listings, Insider Club, Insights and About Us |
| Home page | Page title, the video player, scrolling to the contact form |
| Search | Keyword, type, location, bedrooms and price range filters |

## How it's built

- **Page Object Model:** pages and shared components live in `pages/`, so tests read as user steps and selectors sit in one place.
- **Typed test data:** search options are enums in `helpers/enums/`.
- **Web-first assertions:** `expect(...).toHaveURL()`, `toBeVisible()` and similar wait on their own, with no fixed sleeps.
- **Two projects:** `api` runs fast HTTP checks first, and `chromium` runs the browser tests.
- **Failure evidence:** retries on CI, a trace on the first retry, and a screenshot and video kept for every failed test.

```
.
├── .github/workflows/trigger-tests.yml   # CI pipeline
├── helpers/enums/                        # typed test data
├── pages/                                # page objects
│   └── components/                       # navbar, search bar
├── tests/
│   ├── home.spec.ts                      # home page and navigation
│   ├── search.spec.ts                    # search filters
│   └── pages.api.spec.ts                 # API smoke checks
└── playwright.config.ts
```

## Running locally

```bash
npm ci
npx playwright install chromium
npm test                 # everything
npm run test:api         # API checks only
npm run test:headed      # watch the browser tests run
npm run report           # open the last HTML report
```

To test another environment, set `BASE_URL`:

```bash
BASE_URL=https://staging.example.com npm test
```

## CI pipeline

The workflow in `.github/workflows/trigger-tests.yml`:

1. installs dependencies with an npm cache,
2. installs Chromium,
3. runs the API checks, then the UI tests,
4. annotates failures directly on the pull request,
5. uploads the HTML report as a build artifact for 30 days.

It runs with read-only repository permissions and cancels an older run when a newer commit arrives on the same branch.
