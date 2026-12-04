import { expect, test } from '../../fixtures';

test.describe('Negative UI tests', { tag: ['@negative', '@ui'] }, () => {
  test('rejects an invalid login', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('no-such-user@example.com', 'wrong-password');

    await expect(loginPage.loginError).toBeVisible();
  });
});
