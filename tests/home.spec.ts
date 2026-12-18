import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/home.page";
import { Navbar } from "../pages/components/Navbar";
import { SearchBar } from "../pages/components/SearchBar";

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
});

test("Should open home page", async ({ page }) => {
  await expect(page).toHaveTitle("Ignatev Estate");
});

const navigationCases = [
  { tab: "Listings", path: "/listings" },
  { tab: "Insider Club", path: "/club" },
  { tab: "Insights", path: "/insights" },
  { tab: "About Us", path: "/about-us" },
] as const;

for (const { tab, path } of navigationCases) {
  test(`Should open ${tab} from the navbar`, async ({ page }) => {
    const navbar = new Navbar(page);
    await navbar.clickOnTab(tab);
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}

test("Should open video", async ({ page }) => {
  const home = new HomePage(page);
  await home.clickOnWatchVideo();
  await expect(home.moviePlayer).toBeVisible();
});

test("Should scroll to the contact us section", async ({ page }) => {
  const home = new HomePage(page);
  await home.clickOnContactUs();
  await expect(home.contactUsForm).toBeInViewport();
  await expect(home.contactUsForm).toBeVisible();
});

test("Should input keywords in search bar", async ({ page }) => {
  const searchBar = new SearchBar(page);
  await searchBar.typeInKeywordInput("test");
  await expect(searchBar.keywordInput).toHaveValue("test");
});
