import { defineConfig, devices } from "@playwright/test";

/**
 * Two targets, both public practice sites:
 * - UI tests run against Sauce Demo, a demo web shop.
 * - API tests run against Restful Booker, a demo hotel-booking REST API.
 * Override either with UI_BASE_URL or API_BASE_URL.
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  /* Fail the build on CI if test.only is left in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only, so flaky tests show up as "flaky" instead of failing the run. */
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  /* HTML report everywhere, plus inline annotations on GitHub pull requests. */
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }], ["list"]]
    : [["html", { open: "never" }], ["list"]],
  use: {
    /* The demo shop marks elements with data-test, so getByTestId reads it. */
    testIdAttribute: "data-test",
    /* Evidence for failures: trace on retry, screenshot and video kept only on failure. */
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "api",
      testMatch: /.*\.api\.spec\.ts/,
      use: {
        baseURL: process.env.API_BASE_URL ?? "https://restful-booker.herokuapp.com",
        extraHTTPHeaders: { Accept: "application/json" },
      },
    },
    {
      name: "chromium",
      testIgnore: /.*\.api\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: process.env.UI_BASE_URL ?? "https://www.saucedemo.com",
      },
    },
  ],
});
