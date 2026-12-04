import type { ProductsListResponse } from '../../api/products.api';
import { expect, test } from '../../fixtures';
import { productSchema } from './product.schema';

test.describe('Products API', () => {
  test('API 1: Get All Products List', async ({ productsApi }) => {
    const response = await productsApi.getAllProducts();

    expect(response.status()).toBe(200);

    // The body is JSON even though the server labels it text/html.
    const body = (await response.json()) as ProductsListResponse;
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);

    for (const product of body.products) {
      expect(product, `product ${product.id}`).toEqual(productSchema);
    }
  });

  for (const term of ['top', 'tshirt', 'jean']) {
    test(`API 5: POST To Search Product "${term}"`, async ({ productsApi }) => {
      const response = await productsApi.searchProducts(term);

      expect(response.status()).toBe(200);

      const body = (await response.json()) as ProductsListResponse;
      expect(body.responseCode).toBe(200);
      expect(body.products.length).toBeGreaterThan(0);

      for (const product of body.products) {
        expect(product, `product ${product.id}`).toEqual(productSchema);
        // The search matches on either the product name or its category.
        expect(`${product.name} ${product.category.category}`.toLowerCase()).toContain(term);
      }
    });
  }
});
