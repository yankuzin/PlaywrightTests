import { test, expect } from "./fixtures";
import { users, PASSWORD } from "./data/users";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test("standard user lands on the product list", async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText("Products");
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test("locked-out user sees an error", async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, PASSWORD);
    await expect(loginPage.error).toContainText("locked out");
  });

  test("wrong password is rejected", async ({ loginPage, page }) => {
    await loginPage.login(users.standard, "wrong-password");
    await expect(loginPage.error).toContainText("do not match");
    await expect(page).not.toHaveURL(/inventory/);
  });

  test("empty form asks for a username", async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.error).toContainText("Username is required");
  });
});
