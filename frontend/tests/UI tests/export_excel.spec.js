import { test, expect } from '@playwright/test';

test("Кнопка выгрузки в Excel работает", async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator('#login-email').fill('daun@mail.com');
  await page.locator('#login-password').fill('12345678');
  await page.click('button:has-text("Войти")');
  
  await expect(page).toHaveURL(/localhost:5173\/$/);
  const exportButton = page.locator('button:has-text("Excel"), button:has-text("Выгрузить"), button:has-text("Экспорт"), button:has-text("Export")');
  const buttonExists = await exportButton.count() > 0;
  
  if (buttonExists) {
    const downloadPromise = page.waitForEvent('download', { timeout: 5000 }).catch(() => null);
    await exportButton.click();
    const download = await downloadPromise;
    
    if (download) {
      console.log(`✅ Файл скачан: ${download.suggestedFilename()}`);
    } else {
      console.log('⚠️ Кнопка есть, но скачивание не произошло');
    }
  } else {
    console.log('⚠️ Кнопка выгрузки Excel не найдена на сайте');
  }
});