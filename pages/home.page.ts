import type { Locator, Page } from '@playwright/test';
import { BrandSidebarComponent } from '../components/brand-sidebar.component';
import { CartModalComponent } from '../components/cart-modal.component';
import { CategorySidebarComponent } from '../components/category-sidebar.component';
import { ProductGridComponent } from '../components/product-grid.component';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly path = '/';
  readonly carousel: Locator;
  readonly categories: CategorySidebarComponent;
  readonly brands: BrandSidebarComponent;
  readonly featuredProducts: ProductGridComponent;
  readonly cartModal: CartModalComponent;

  constructor(page: Page) {
    super(page);
    this.carousel = page.locator('#slider-carousel');
    this.categories = new CategorySidebarComponent(page);
    this.brands = new BrandSidebarComponent(page);
    this.featuredProducts = new ProductGridComponent(page);
    this.cartModal = new CartModalComponent(page);
  }
}
