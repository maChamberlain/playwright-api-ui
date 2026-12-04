import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export class BrandSidebarComponent extends BaseComponent {
  readonly brandLinks: Locator;

  constructor(page: Page) {
    super(page, page.locator('.brands_products'));
    this.brandLinks = this.root.getByRole('link');
  }

  async open(brand: string): Promise<void> {
    await this.root.locator(`a[href="/brand_products/${brand}"]`).click();
  }
}
