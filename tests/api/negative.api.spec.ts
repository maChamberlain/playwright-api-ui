import type { ApiMessageResponse } from '../../api/base.api';
import { expect, test } from '../../fixtures';

test.describe('Negative API tests', { tag: ['@negative', '@api'] }, () => {
  test('API 2: POST To All Products List', async ({ productsApi }) => {
    const response = await productsApi.postToProductsList();

    // The HTTP status is 200; the documented 405 is only reported in the body.
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ApiMessageResponse;
    expect(body).toEqual({
      responseCode: 405,
      message: 'This request method is not supported.',
    });
  });

  test('API 4: PUT To All Brands List', async ({ brandsApi }) => {
    const response = await brandsApi.putToBrandsList();

    // The HTTP status is 200; the documented 405 is only reported in the body.
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ApiMessageResponse;
    expect(body).toEqual({
      responseCode: 405,
      message: 'This request method is not supported.',
    });
  });

  test('API 6: POST To Search Product without search_product parameter', async ({ productsApi }) => {
    const response = await productsApi.searchProducts();

    // The HTTP status is 200; the documented 400 is only reported in the body.
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ApiMessageResponse;
    expect(body).toEqual({
      responseCode: 400,
      message: 'Bad request, search_product parameter is missing in POST request.',
    });
  });
});
