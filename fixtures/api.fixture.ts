import { test as base } from '@playwright/test';
import { BrandsApi } from '../api/brands.api';
import { ProductsApi } from '../api/products.api';

interface ApiFixtures {
  productsApi: ProductsApi;
  brandsApi: BrandsApi;
}

export const test = base.extend<ApiFixtures>({
  productsApi: async ({ request }, use) => use(new ProductsApi(request)),
  brandsApi: async ({ request }, use) => use(new BrandsApi(request)),
});
