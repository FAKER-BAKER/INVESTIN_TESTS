import { test, expect } from '@playwright/test';

test("Навигация между страницами работает", async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator('#login-email').fill('daun@mail.com');
  await page.locator('#login-password').fill('12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  const navItems = ['Обзор', 'Портфель', 'Рынок', 'Новости', 'ML-анализ'];
  
  for (const item of navItems) {
    await page.click(`a:has-text("${item}")`);
    await page.waitForLoadState('networkidle', { timeout: 10000 });
    const currentUrl = page.url();
    console.log(`Страница "${item}": ${currentUrl}`);
    await page.goto('http://localhost:5173/');
    await page.waitForLoadState('networkidle');
  }
  
  console.log('✅ Все страницы открываются');
});