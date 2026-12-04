import { CartPage } from '../pages/cart.page';
import { ContactUsPage } from '../pages/contact-us.page';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { ProductDetailsPage } from '../pages/product-details.page';
import { ProductListingPage } from '../pages/product-listing.page';
import { ProductsPage } from '../pages/products.page';
import { test as base } from './base.fixture';

interface PageFixtures {
  homePage: HomePage;
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
  productListingPage: ProductListingPage;
  cartPage: CartPage;
  loginPage: LoginPage;
  contactUsPage: ContactUsPage;
}

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  productListingPage: async ({ page }, use) => use(new ProductListingPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  contactUsPage: async ({ page }, use) => use(new ContactUsPage(page)),
});
