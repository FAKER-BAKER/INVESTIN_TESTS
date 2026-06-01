import { test, expect } from '@playwright/test';

test('Формирование прогноза', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'daun@mail.com');
  await page.fill('#login-password, #password', '12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  await page.click('a:has-text("ML-анализ"), a:has-text("Прогноз")');
  await page.waitForLoadState('networkidle');
  const tickerSelect = page.locator('select, input[placeholder*="тикер"], input[placeholder*="ticker"]');
  if (await tickerSelect.count() > 0) {
    await tickerSelect.selectOption('AAPL');
  }
  await page.click('button:has-text("Рассчитать"), button:has-text("Прогноз")');
  await expect(page.locator('.forecast-result, .prediction-value, [data-testid="forecast"]')).toBeVisible({ timeout: 15000 });
  const table = page.locator('table, .table');
  const chart = page.locator('canvas');
  
  if (await table.count() > 0) {
    await expect(table.first()).toBeVisible();
    console.log('✅ Таблица прогноза отображается');
  }
  
  if (await chart.count() > 0) {
    await expect(chart.first()).toBeVisible();
    console.log('✅ График прогноза отображается');
  }
  
  console.log('✅ Сценарий формирования прогноза выполнен');
});