import { test, expect } from "@playwright/test";

/**
 * Fast API-level smoke checks. They run without a browser, so they catch
 * a broken deployment before the slower UI tests start.
 */
const pages = ["/", "/listings", "/club", "/insights", "/about-us"];

for (const path of pages) {
  test(`GET ${path} returns an HTML page`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status(), `status for ${path}`).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/html");
  });
}
