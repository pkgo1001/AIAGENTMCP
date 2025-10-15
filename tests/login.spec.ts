import { test, expect } from '@playwright/test';
import { LoginPage } from '../POM/LoginPage';

test('Successful login on rahulshettyacademy.com', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('rahulshettyacademy', 'learning');
  // Wait for navigation or success indicator
  await page.waitForSelector('.btn.btn-info'); // Dashboard or logout button
  // Assert that the user is logged in by checking for a known element
  await expect(page.locator('.btn.btn-info')).toBeVisible();
});
