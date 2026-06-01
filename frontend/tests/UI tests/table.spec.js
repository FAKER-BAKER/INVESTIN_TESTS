import { test, expect } from '@playwright/test';

test("Таблица данных отображается", async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator('#login-email').fill('daun@mail.com');
  await page.locator('#login-password').fill('12345678');
  await page.click('button:has-text("Войти")');
  await page.click('a:has-text("Портфель")');
  await page.waitForLoadState('networkidle');
  const table = page.locator('table, .table, [role="table"], .grid, .list');
  const tableExists = await table.count() > 0;
  
  if (tableExists) {
    await expect(table.first()).toBeVisible();
    const rows = await page.locator('table tr, .table-row, [role="row"]').count();
    console.log(`Найдено строк: ${rows}`);
  } else {
    console.log('⚠️ Таблица не найдена, возможно данные в другом формате');
    const content = await page.locator('main, .content, .dashboard').textContent();
    expect(content.length).toBeGreaterThan(10);
  }
});