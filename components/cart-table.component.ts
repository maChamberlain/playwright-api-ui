import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export class CartTableComponent extends BaseComponent {
  readonly rows: Locator;

  constructor(page: Page) {
    super(page, page.locator('#cart_info_table'));
    this.rows = this.root.locator('tbody tr');
  }

  row(productName: string): Locator {
    return this.rows.filter({ has: this.page.getByRole('link', { name: productName, exact: true }) });
  }

  price(productName: string): Locator {
    return this.row(productName).locator('.cart_price p');
  }

  quantity(productName: string): Locator {
    return this.row(productName).locator('.cart_quantity button');
  }

  total(productName: string): Locator {
    return this.row(productName).locator('.cart_total_price');
  }

  async remove(productName: string): Promise<void> {
    await this.row(productName).locator('.cart_quantity_delete').click();
  }
}
