import type { Locator, Page } from '@playwright/test';

/** A reusable piece of UI, scoped to a root element. */
export abstract class BaseComponent {
  constructor(
    protected readonly page: Page,
    readonly root: Locator,
  ) {}
}
