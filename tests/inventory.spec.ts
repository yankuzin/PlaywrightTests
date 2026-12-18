import { test, expect } from "./fixtures";

test.describe("Product list", () => {
  test("sorts prices low to high", async ({ loggedIn }) => {
    await loggedIn.sortBy("lohi");
    const prices = await loggedIn.priceValues();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test("sorts names Z to A", async ({ loggedIn }) => {
    await loggedIn.sortBy("za");
    const names = await loggedIn.names.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test("cart badge follows add and remove", async ({ loggedIn }) => {
    await loggedIn.addToCart("sauce-labs-backpack");
    await loggedIn.addToCart("sauce-labs-bike-light");
    await expect(loggedIn.cartBadge).toHaveText("2");

    await loggedIn.removeFromCart("sauce-labs-backpack");
    await expect(loggedIn.cartBadge).toHaveText("1");
  });
});
