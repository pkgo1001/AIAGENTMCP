import { test, expect } from '@playwright/test';

// Test for successful login on rahulshettyacademy.com

test('Successful login on rahulshettyacademy.com', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');
  // Wait for navigation or success indicator
  await page.waitForSelector(".btn.btn-info"); // Dashboard or logout button
  // Assert that the user is logged in by checking for a known element
  await expect(page.locator('.btn.btn-info')).toBeVisible();
});
