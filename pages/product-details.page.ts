import type { Locator, Page } from '@playwright/test';
import { CartModalComponent } from '../components/cart-modal.component';
import { BasePage } from './base.page';

export class ProductDetailsPage extends BasePage {
  readonly path: string;
  readonly name: Locator;
  readonly price: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartModal: CartModalComponent;

  constructor(page: Page, productId = 1) {
    super(page);
    this.path = `/product_details/${productId}`;
    const info = page.locator('.product-information');
    this.name = info.getByRole('heading', { level: 2 });
    this.price = info.getByText(/^Rs\. \d+$/);
    this.quantityInput = info.locator('#quantity');
    this.addToCartButton = info.getByRole('button', { name: 'Add to cart' });
    this.cartModal = new CartModalComponent(page);
  }

  async addToCart(quantity = 1): Promise<void> {
    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
  }
}
