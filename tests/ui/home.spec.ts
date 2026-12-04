import { expect, test } from '../../fixtures';

test.describe('Home page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('shows the carousel and featured products', async ({ homePage }) => {
    await expect(homePage.carousel).toBeVisible();
    await expect(homePage.featuredProducts.title).toHaveText('Features Items');
    await expect(homePage.featuredProducts.cards).not.toHaveCount(0);
  });

  test('navigates to products from the header', async ({ homePage, productsPage, page }) => {
    await homePage.productsLink.click();

    await expect(page).toHaveURL(/\/products$/);
    await expect(productsPage.products.title).toHaveText('All Products');
  });

  test('filters by category', async ({ homePage, productListingPage, page }) => {
    await homePage.categories.open('Women', 'Dress');

    await expect(page).toHaveURL(/\/category_products\/1$/);
    await expect(productListingPage.products.title).toHaveText('Women - Dress Products');
  });

  test('subscribes from the footer', async ({ homePage }) => {
    await homePage.subscribe('playwright-demo@example.com');

    await expect(homePage.subscriptionSuccessMessage).toBeVisible();
  });
});
