import type { Page } from '@playwright/test';
import { BrandSidebarComponent } from '../components/brand-sidebar.component';
import { CartModalComponent } from '../components/cart-modal.component';
import { CategorySidebarComponent } from '../components/category-sidebar.component';
import { ProductGridComponent } from '../components/product-grid.component';
import { BasePage } from './base.page';

/** Category and brand result pages, which share one layout. */
export class ProductListingPage extends BasePage {
  readonly path: string;
  readonly categories: CategorySidebarComponent;
  readonly brands: BrandSidebarComponent;
  readonly products: ProductGridComponent;
  readonly cartModal: CartModalComponent;

  constructor(page: Page, path = '/category_products/1') {
    super(page);
    this.path = path;
    this.categories = new CategorySidebarComponent(page);
    this.brands = new BrandSidebarComponent(page);
    this.products = new ProductGridComponent(page);
    this.cartModal = new CartModalComponent(page);
  }
}
