import { test, expect } from '@playwright/test';

test("График отображается на странице", async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator('#login-email').fill('daun@mail.com');
  await page.locator('#login-password').fill('12345678');
  await page.click('button:has-text("Войти")');

  await page.goto('http://localhost:5173/market');
  const canvas = page.locator('canvas');
  const canvasCount = await canvas.count();
  
  if (canvasCount > 0) {
    console.log(`✅ Найдено ${canvasCount} графиков на странице`);
  } else {
    const chart = page.locator('[class*="chart"], [class*="Chart"]');
    await expect(chart.first()).toBeVisible();
    console.log('✅ График отображается');
  }
});