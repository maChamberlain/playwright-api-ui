import { expect, test } from '../../fixtures';

test.describe('Cart', () => {
  test('adds a product from the product list', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.products.cardByName('Blue Top').addToCart();
    await productsPage.cartModal.viewCart();

    await expect(cartPage.table.rows).toHaveCount(1);
    await expect(cartPage.table.quantity('Blue Top')).toHaveText('1');
    await expect(cartPage.table.total('Blue Top')).toHaveText('Rs. 500');
  });

  test('adds a chosen quantity from product details', async ({ productDetailsPage, cartPage }) => {
    await productDetailsPage.goto();
    await productDetailsPage.addToCart(3);
    await productDetailsPage.cartModal.viewCart();

    await expect(cartPage.table.quantity('Blue Top')).toHaveText('3');
    await expect(cartPage.table.total('Blue Top')).toHaveText('Rs. 1500');
  });

  test('removes a product', async ({ productDetailsPage, cartPage }) => {
    await productDetailsPage.goto();
    await productDetailsPage.addToCart();
    await productDetailsPage.cartModal.viewCart();
    await cartPage.table.remove('Blue Top');

    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
