import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export class ProductSearchComponent extends BaseComponent {
  readonly input: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, page.locator('section').filter({ has: page.locator('#search_product') }));
    this.input = this.root.locator('#search_product');
    this.submitButton = this.root.locator('#submit_search');
  }

  async search(term: string): Promise<void> {
    await this.input.fill(term);
    await this.submitButton.click();
  }
}
