import { test, expect } from '@playwright/test';

test('Регистрация и вход пользователя', async ({ page }) => {
  const uniqueEmail = `e2e_${Date.now()}@test.com`;
  await page.goto('http://localhost:5173/register');
  await page.fill('#register-email, #email', uniqueEmail);
  await page.fill('#register-password, #password', 'Test123456!');
  await page.fill('#confirm-password, #password2', 'Test123456!');
  await page.click('button:has-text("Зарегистрироваться")');
  await expect(page).toHaveURL(/localhost:5173\/$|login/);
  if (page.url().includes('login')) {
    await page.fill('#login-email, #email', uniqueEmail);
    await page.fill('#login-password, #password', 'Test123456!');
    await page.click('button:has-text("Войти")');
    await expect(page).toHaveURL(/localhost:5173\/$/);
  }
  await expect(page.locator('nav, .dashboard, main')).toBeVisible();
  console.log('✅ Сценарий регистрации и входа выполнен');
});