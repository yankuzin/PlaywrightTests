import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright configuration.
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  /* One minute per test is plenty for UI checks on a public site. */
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
    baseURL: process.env.BASE_URL ?? "https://estateadmin.somespace.space",
    /* Evidence for failures: trace on retry, screenshot and video kept only on failure. */
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "api",
      testMatch: /.*\.api\.spec\.ts/,
    },
    {
      name: "chromium",
      testIgnore: /.*\.api\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
