import type { Locator, Page } from '@playwright/test';
import { CartTableComponent } from '../components/cart-table.component';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly path = '/view_cart';
  readonly table: CartTableComponent;
  readonly emptyCartMessage: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.table = new CartTableComponent(page);
    this.emptyCartMessage = page.locator('#empty_cart');
    this.checkoutButton = page.getByText('Proceed To Checkout');
  }
}
