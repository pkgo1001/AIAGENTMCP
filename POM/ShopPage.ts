import { Page, Locator } from '@playwright/test';

export class ShopPage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('app-card');
    this.checkoutButton = page.getByText('Checkout', { exact: false });
  }

  async addProductToCart(productName: string) {
    // Find the product card with the given product name and click its button
    await this.productCards.filter({ hasText: productName }).getByRole('button').click();
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}
