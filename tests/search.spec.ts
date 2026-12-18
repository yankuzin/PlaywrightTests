import { test, expect } from "@playwright/test";
import { SearchBar } from "../pages/components/SearchBar";
import { SearchType } from "../helpers/enums/SearchType";
import { SearchLocation } from "../helpers/enums/SearchLocation";

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
});

test("Should fill every search filter and submit", async ({ page }) => {
  const searchBar = new SearchBar(page);

  await test.step("Enter a keyword", async () => {
    await searchBar.typeInKeywordInput("Villa");
    await expect(searchBar.keywordInput).toHaveValue("Villa");
  });

  await test.step("Pick type and location", async () => {
    await searchBar.clickOnTypeDropDown();
    await searchBar.selectType(SearchType.ForRent);
    await searchBar.clickOnLocationDropDown();
    await searchBar.selectLocation(SearchLocation.Location1);
  });

  await test.step("Set bedrooms and price range", async () => {
    await searchBar.clickOnBedroomInput();
    await searchBar.clickMultipleTimes(searchBar.increaseBedNumber, 5);
    await searchBar.clickOnPriceInput();
    await searchBar.setPriceRange(10_000_000, 20_000_000);
    await expect(searchBar.priceInputFrom).toHaveValue("10000000");
    await expect(searchBar.priceInputTo).toHaveValue("20000000");
  });

  await test.step("Submit the search", async () => {
    await searchBar.clickOnSearchButton();
    await expect(searchBar.searchButton).toBeEnabled();
  });
});
