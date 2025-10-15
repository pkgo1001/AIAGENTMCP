import { test, expect } from '@playwright/test';

// Test for adding Samsung Note 8 to cart and validating it was added

test('Add Samsung Note 8 to cart and validate', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');
  // Wait for navigation to the shop page
  await page.waitForSelector('.btn.btn-info');
  await page.click('.btn.btn-info'); // Click 'Shop' button

  // Add Samsung Note 8 to cart using robust selector
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
  await page.getByText('Checkout ( 1 ) (current)').click();
  await expect(page.locator('h4')).toContainText('Samsung Note 8');
});
