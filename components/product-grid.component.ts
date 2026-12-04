import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';
import { ProductCardComponent } from './product-card.component';

export class ProductGridComponent extends BaseComponent {
  readonly title: Locator;
  readonly cards: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page, page.locator('.features_items'));
    this.title = this.root.locator('.title');
    this.cards = this.root.locator('.product-image-wrapper');
    this.productNames = this.cards.locator('.productinfo p');
  }

  card(index: number): ProductCardComponent {
    return new ProductCardComponent(this.page, this.cards.nth(index));
  }

  cardByName(name: string): ProductCardComponent {
    const match = this.page.locator('.productinfo p').getByText(name, { exact: true });
    return new ProductCardComponent(this.page, this.cards.filter({ has: match }));
  }
}
