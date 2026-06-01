import { test, expect } from '@playwright/test';

test("Экран прогноза содержит элементы", async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator('#login-email').fill('daun@mail.com');
  await page.locator('#login-password').fill('12345678');
  await page.click('button:has-text("Войти")');
  await page.click('a:has-text("ML-анализ")');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/ml|forecast|predict/i);
  const inputs = await page.locator('input, select, textarea').count();
  console.log(`Найдено полей ввода: ${inputs}`);
  const buttons = await page.locator('button').count();
  console.log(`Найдено кнопок: ${buttons}`);
  expect(inputs + buttons).toBeGreaterThan(0);
});