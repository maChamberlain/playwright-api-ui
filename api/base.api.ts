import type { APIRequestContext } from '@playwright/test';

/** Body returned when the API has a message instead of data, such as errors. */
export interface ApiMessageResponse {
  responseCode: number;
  message: string;
}

/** Shared plumbing for API clients, the API counterpart of BasePage. */
export abstract class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}
}
