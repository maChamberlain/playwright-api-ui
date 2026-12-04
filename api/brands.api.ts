import type { APIResponse } from '@playwright/test';
import { BaseApi } from './base.api';

export interface Brand {
  id: number;
  brand: string;
}

export interface BrandsListResponse {
  responseCode: number;
  /** One entry per product, so brand names repeat. */
  brands: Brand[];
}

export class BrandsApi extends BaseApi {
  getAllBrands(): Promise<APIResponse> {
    return this.request.get('/api/brandsList');
  }

  /** Not supported by the API; used to verify that it rejects the method. */
  putToBrandsList(): Promise<APIResponse> {
    return this.request.put('/api/brandsList');
  }
}
