import { test, expect } from '@playwright/test';

test('Формирование прогноза', async ({ page }) => {
  // 1. Вход
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email', 'daun@mail.com');
  await page.fill('#login-password', '12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  console.log('✅ Вход выполнен');

  // 2. Переход на страницу прогноза
  await page.click('a:has-text("ML-анализ")');
  await page.waitForLoadState('networkidle');
  console.log('✅ Страница прогноза открыта');

  // 3. Нажатие на кнопку расчёта
  await page.click('button:has-text("Рассчитать")');
  console.log('✅ Запрос на прогноз отправлен');

  // 4. Проверка, что график появился
  await expect(page.locator('canvas')).toBeVisible({ timeout: 15000 });
  console.log('✅ График отображается');

  // 5. Проверка, что таблица с данными появилась
  await expect(page.locator('table, .table, .forecast-table')).toBeVisible();
  console.log('✅ Таблица прогноза отображается');

  // 6. Проверка, что есть прогнозное значение
  const forecastValue = page.locator('.prediction-value, .forecast-number, [data-testid="prediction"]');
  await expect(forecastValue).toBeVisible();
  const value = await forecastValue.textContent();
  console.log(`✅ Прогнозное значение: ${value}`);

  console.log('🎉 Полный E2E сценарий прогноза выполнен');
});