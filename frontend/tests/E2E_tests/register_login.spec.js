import { test, expect } from '@playwright/test';

test('Регистрация и вход пользователя', async ({ page, request }) => {
  const uniqueEmail = `e2e_${Date.now()}@gmail.com`;
  
  // 1. Регистрация через API (минуя UI)
  const registerResponse = await request.post('http://localhost:8000/api/v1/auth/register', {
    data: {
      email: uniqueEmail,
      password: 'Test123456!'
    }
  });
  
  expect(registerResponse.status()).toBe(201);
  console.log('✅ Пользователь создан через API');
  
  // 2. Вход через UI
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email', uniqueEmail);
  await page.fill('#login-password', 'Test123456!');
  await page.click('button:has-text("Войти")');
  
  await expect(page).toHaveURL(/localhost:5173\/$/);
  console.log('✅ Вход выполнен');
});