import { test, expect } from "./fixtures";

test.describe("Checkout", () => {
  test.beforeEach(async ({ loggedIn }) => {
    await loggedIn.addToCart("sauce-labs-backpack");
    await loggedIn.addToCart("sauce-labs-bike-light");
    await loggedIn.openCart();
  });

  test("completes an order for two items", async ({ cartPage, checkoutPage, page }) => {
    await test.step("Review the cart", async () => {
      await expect(cartPage.items).toHaveCount(2);
      await cartPage.checkout();
    });

    await test.step("Enter shipping details", async () => {
      await checkoutPage.fillInformation("Ada", "Lovelace", "11550");
      await expect(checkoutPage.subtotal).toHaveText("Item total: $39.98");
    });

    await test.step("Place the order", async () => {
      await checkoutPage.finish();
      await expect(page).toHaveURL(/checkout-complete\.html$/);
      await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");
    });
  });

  test("requires a postal code", async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();
    await checkoutPage.fillInformation("Ada", "Lovelace", "");
    await expect(checkoutPage.error).toContainText("Postal Code is required");
  });
});
