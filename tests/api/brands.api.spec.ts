import type { BrandsListResponse } from '../../api/brands.api';
import { expect, test } from '../../fixtures';

test.describe('Brands API', () => {
  test('API 3: Get All Brands List', async ({ brandsApi }) => {
    const response = await brandsApi.getAllBrands();

    expect(response.status()).toBe(200);

    const body = (await response.json()) as BrandsListResponse;
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);

    for (const brand of body.brands) {
      expect(brand, `brand ${brand.id}`).toEqual({
        id: expect.any(Number),
        brand: expect.stringMatching(/\S/),
      });
    }

    // Names repeat in this list, but each entry has its own id.
    const ids = body.brands.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
