import type { Locator, Page } from '@playwright/test';

/**
 * Everything that appears on every page (header navigation and footer
 * subscription) lives here and is inherited by all page objects.
 */
export abstract class BasePage {
  /** Path relative to `baseURL` in playwright.config.ts. */
  abstract readonly path: string;

  // Header
  readonly header: Locator;
  readonly homeLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly loginLink: Locator;
  readonly contactUsLink: Locator;

  // Footer
  readonly footer: Locator;
  readonly subscriptionEmailInput: Locator;
  readonly subscribeButton: Locator;
  readonly subscriptionSuccessMessage: Locator;

  constructor(readonly page: Page) {
    this.header = page.locator('header');
    this.homeLink = this.header.getByRole('link', { name: 'Home' });
    this.productsLink = this.header.getByRole('link', { name: 'Products' });
    this.cartLink = this.header.getByRole('link', { name: 'Cart' });
    this.loginLink = this.header.getByRole('link', { name: 'Signup / Login' });
    this.contactUsLink = this.header.getByRole('link', { name: 'Contact us' });

    this.footer = page.locator('#footer');
    this.subscriptionEmailInput = this.footer.locator('#susbscribe_email'); // typo is in the site's markup
    this.subscribeButton = this.footer.locator('#subscribe');
    this.subscriptionSuccessMessage = this.footer.locator('#success-subscribe');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  async subscribe(email: string): Promise<void> {
    await this.subscriptionEmailInput.fill(email);
    await this.subscribeButton.click();
  }
}
