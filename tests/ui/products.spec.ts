import { expect, test } from '../../fixtures';

test.describe('Products', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.goto();
  });

  test('searches for a product', async ({ productsPage }) => {
    await productsPage.search.search('Blue Top');

    await expect(productsPage.products.title).toHaveText('Searched Products');
    await expect(productsPage.products.productNames.filter({ hasText: 'Blue Top' })).toBeVisible();
  });

  test('opens product details', async ({ productsPage, productDetailsPage }) => {
    await productsPage.products.cardByName('Blue Top').viewDetails();

    await expect(productDetailsPage.name).toHaveText('Blue Top');
    await expect(productDetailsPage.price).toHaveText('Rs. 500');
  });

  test('filters by brand', async ({ productsPage, productListingPage, page }) => {
    await productsPage.brands.open('Polo');

    await expect(page).toHaveURL(/\/brand_products\/Polo$/);
    await expect(productListingPage.products.title).toHaveText('Brand - Polo Products');
  });
});
