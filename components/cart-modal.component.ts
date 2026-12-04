import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/** The "Added!" confirmation shown after adding a product to the cart. */
export class CartModalComponent extends BaseComponent {
  readonly title: Locator;
  readonly viewCartLink: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page, page.locator('#cartModal'));
    this.title = this.root.locator('.modal-title');
    this.viewCartLink = this.root.getByRole('link', { name: 'View Cart' });
    this.continueShoppingButton = this.root.getByRole('button', { name: 'Continue Shopping' });
  }

  async viewCart(): Promise<void> {
    await this.viewCartLink.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
