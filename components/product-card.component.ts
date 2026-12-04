import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export class ProductCardComponent extends BaseComponent {
  readonly name: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly viewProductLink: Locator;

  constructor(page: Page, root: Locator) {
    super(page, root);
    this.name = root.locator('.productinfo p');
    this.price = root.locator('.productinfo h2');
    this.addToCartButton = root.locator('.product-overlay .add-to-cart');
    this.viewProductLink = root.getByRole('link', { name: 'View Product' });
  }

  async addToCart(): Promise<void> {
    // The clickable button lives in an overlay that slides in on hover.
    await this.root.hover();
    await this.addToCartButton.click();
  }

  async viewDetails(): Promise<void> {
    await this.viewProductLink.click();
  }
}
