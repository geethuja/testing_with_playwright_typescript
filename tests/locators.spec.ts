import { test, expect } from '@playwright/test';

test('TC01 Locators by Playwright getby locators', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');
  await page.getByPlaceholder('Full Name').fill('Geethu');
  
});