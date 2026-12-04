import type { APIResponse } from '@playwright/test';
import { BaseApi } from './base.api';

export interface Product {
  id: number;
  name: string;
  price: string;
  brand: string;
  category: {
    usertype: { usertype: string };
    category: string;
  };
}

export interface ProductsListResponse {
  /** The API reports its own status here, in addition to the HTTP status. */
  responseCode: number;
  products: Product[];
}

export class ProductsApi extends BaseApi {
  getAllProducts(): Promise<APIResponse> {
    return this.request.get('/api/productsList');
  }

  /** Not supported by the API; used to verify that it rejects the method. */
  postToProductsList(): Promise<APIResponse> {
    return this.request.post('/api/productsList');
  }

  /** Omit the term to send the request without the search_product parameter. */
  searchProducts(term?: string): Promise<APIResponse> {
    return this.request.post(
      '/api/searchProduct',
      term === undefined ? undefined : { form: { search_product: term } },
    );
  }
}
