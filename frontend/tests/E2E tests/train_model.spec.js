import { test, expect } from '@playwright/test';

test('Обучение модели прогнозирования (администратор)', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'admin@example.com');
  await page.fill('#login-password, #password', 'adminpass');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  await page.click('a:has-text("Админ"), a:has-text("Admin"), a:has-text("Управление")');
  await page.click('a:has-text("ML"), a:has-text("Обучение"), button:has-text("Обучение модели")');
  const params = page.locator('input, select');
  if (await params.count() > 0) {
    await params.first().fill('AAPL');
  }
  await page.click('button:has-text("Запустить обучение"), button:has-text("Train")');
  await expect(page.locator('.success, .notification, [role="status"]')).toBeVisible({ timeout: 10000 });
  console.log('✅ Обучение модели запущено успешно');
});