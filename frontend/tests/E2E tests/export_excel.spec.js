import { test, expect } from '@playwright/test';

test('Выгрузка результатов прогнозирования в Excel', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'daun@mail.com');
  await page.fill('#login-password, #password', '12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  await page.click('a:has-text("ML-анализ"), a:has-text("Прогноз")');
  await page.waitForLoadState('networkidle');
  const forecastButton = page.locator('button:has-text("Рассчитать"), button:has-text("Прогноз")');
  if (await forecastButton.isVisible()) {
    await forecastButton.click();
    await page.waitForTimeout(3000);
  }
  const exportButton = page.locator('button:has-text("Excel"), button:has-text("Выгрузить"), button:has-text("Export")');
  await expect(exportButton).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await exportButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.xlsx|\.xls|\.csv/i);
  console.log(`✅ Файл скачан: ${download.suggestedFilename()}`);
});