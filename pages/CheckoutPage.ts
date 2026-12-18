import { type Locator, type Page } from "@playwright/test";

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly error: Locator;
  readonly subtotal: Locator;
  readonly completeHeader: Locator;

  constructor(readonly page: Page) {
    this.firstName = page.getByTestId("firstName");
    this.lastName = page.getByTestId("lastName");
    this.postalCode = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.finishButton = page.getByTestId("finish");
    this.error = page.getByTestId("error");
    this.subtotal = page.getByTestId("subtotal-label");
    this.completeHeader = page.getByTestId("complete-header");
  }

  async fillInformation(first: string, last: string, postal: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postal);
    await this.continueButton.click();
  }

  finish() {
    return this.finishButton.click();
  }
}
