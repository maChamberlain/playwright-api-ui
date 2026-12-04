import { mergeTests } from '@playwright/test';
import { test as apiTest } from './api.fixture';
import { test as pagesTest } from './pages.fixture';

export { expect } from '@playwright/test';
export const test = mergeTests(pagesTest, apiTest);
