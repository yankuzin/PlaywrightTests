import { type Locator, type Page } from "@playwright/test";

export type SortOption = "az" | "za" | "lohi" | "hilo";

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly prices: Locator;
  readonly names: Locator;
  readonly sort: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(readonly page: Page) {
    this.title = page.getByTestId("title");
    this.items = page.getByTestId("inventory-item");
    this.prices = page.getByTestId("inventory-item-price");
    this.names = page.getByTestId("inventory-item-name");
    this.sort = page.getByTestId("product-sort-container");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
  }

  /** Product ids follow the site's pattern, e.g. "sauce-labs-backpack". */
  addToCart(productId: string) {
    return this.page.getByTestId(`add-to-cart-${productId}`).click();
  }

  removeFromCart(productId: string) {
    return this.page.getByTestId(`remove-${productId}`).click();
  }

  sortBy(option: SortOption) {
    return this.sort.selectOption(option);
  }

  async priceValues(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map((t) => Number(t.replace("$", "")));
  }

  openCart() {
    return this.cartLink.click();
  }
}
