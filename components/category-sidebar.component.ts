import type { Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export type Category = 'Women' | 'Men' | 'Kids';

export class CategorySidebarComponent extends BaseComponent {
  constructor(page: Page) {
    super(page, page.locator('#accordian'));
  }

  async open(category: Category, subcategory: string): Promise<void> {
    await this.root.locator(`a[href="#${category}"]`).click();
    await this.root.locator(`#${category}`).getByRole('link', { name: subcategory, exact: true }).click();
  }
}
