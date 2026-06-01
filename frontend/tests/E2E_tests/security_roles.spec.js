import { test, expect } from '@playwright/test';

test('Проверка прав доступа - обычный пользователь', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'daun@mail.com');
  await page.fill('#login-password, #password', '12345678');
  await page.click('button:has-text("Войти")');
  
  await page.goto('http://localhost:5173/admin');
  
  await expect(page).toHaveURL(/login/);
  console.log('✅ Доступ к админке запрещён (редирект на логин)');
});