import { expect, test } from '../../fixtures';

test.describe('Forms', () => {
  test('fills in the contact form', async ({ contactUsPage }) => {
    await contactUsPage.goto();
    await contactUsPage.fillForm({
      name: 'Demo User',
      email: 'playwright-demo@example.com',
      subject: 'Demo',
      message: 'Filled in by Playwright; not submitted.',
    });

    await expect(contactUsPage.emailInput).toHaveValue('playwright-demo@example.com');
    await expect(contactUsPage.submitButton).toBeEnabled();
  });
});
