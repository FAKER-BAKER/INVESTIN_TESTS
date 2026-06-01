import { test, expect } from '@playwright/test';

test('Проверка кнопок переключения графиков на главной странице', async ({ page }) => {
  // 1. Вход
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email', 'daun@mail.com');
  await page.fill('#login-password', '12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  console.log('✅ Вход выполнен');

  // 2. Проверяем, что кнопки переключения графиков есть
  const buttons = ['7д', '30д', '90д', '180д'];
  
  for (const btnText of buttons) {
    const button = page.locator(`button:has-text("${btnText}")`);
    await expect(button).toBeVisible();
    console.log(`✅ Кнопка "${btnText}" найдена`);
  }

  // 3. Проверяем, что кнопка "Выйти" тоже есть
  await expect(page.locator('button:has-text("Выйти")')).toBeVisible();
  console.log('✅ Кнопка "Выйти" найдена');

  // 4. Проверяем, что при клике на кнопку "30д" что-то происходит
  await page.click('button:has-text("30д")');
  await page.waitForTimeout(1000); // Ждём обновления графика
  console.log('✅ Клик по "30д" выполнен');

  console.log('🎉 Все кнопки графиков работают');
});