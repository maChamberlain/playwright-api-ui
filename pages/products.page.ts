import type { Page } from '@playwright/test';
import { BrandSidebarComponent } from '../components/brand-sidebar.component';
import { CartModalComponent } from '../components/cart-modal.component';
import { CategorySidebarComponent } from '../components/category-sidebar.component';
import { ProductGridComponent } from '../components/product-grid.component';
import { ProductSearchComponent } from '../components/product-search.component';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  readonly path = '/products';
  readonly search: ProductSearchComponent;
  readonly categories: CategorySidebarComponent;
  readonly brands: BrandSidebarComponent;
  readonly products: ProductGridComponent;
  readonly cartModal: CartModalComponent;

  constructor(page: Page) {
    super(page);
    this.search = new ProductSearchComponent(page);
    this.categories = new CategorySidebarComponent(page);
    this.brands = new BrandSidebarComponent(page);
    this.products = new ProductGridComponent(page);
    this.cartModal = new CartModalComponent(page);
  }
}
