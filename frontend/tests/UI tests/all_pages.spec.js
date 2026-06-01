import { test, expect } from '@playwright/test';

test("После входа доступны все основные экраны", async ({ page }) => {
  // 1. Вход в аккаунт
  await page.goto('http://localhost:5173/login');
  await page.locator('#login-email').fill('daun@mail.com');
  await page.locator('#login-password').fill('12345678');
  await page.click('button:has-text("Войти")');
  
  // 2. Ждём перехода на главную
  await expect(page).toHaveURL(/localhost:5173\/$/);
  
  // 3. Находим все навигационные ссылки (по классу nav-link)
  const navLinks = page.locator('.nav-link');
  const linkCount = await navLinks.count();
  
  console.log(`Найдено ссылок в навигации: ${linkCount}`);
  expect(linkCount).toBeGreaterThan(0);
  
  // 4. Проверяем каждую ссылку (кликаем и возвращаемся назад)
  for (let i = 0; i < linkCount; i++) {
    const link = navLinks.nth(i);
    const linkText = await link.textContent();
    console.log(`Переход по ссылке: ${linkText}`);
    
    // Запоминаем текущий URL перед кликом
    const beforeUrl = page.url();
    
    // Кликаем по ссылке
    await link.click();
    
    // Ждём загрузки страницы
    await page.waitForLoadState('networkidle');
    
    // Проверяем, что URL изменился
    const afterUrl = page.url();
    expect(afterUrl).not.toBe(beforeUrl);
    console.log(`  ✅ Перешли на: ${afterUrl}`);
    
    // Возвращаемся на главную страницу перед следующим кликом
    await page.goto('http://localhost:5173/');
    await page.waitForLoadState('networkidle');
  }
  
  console.log('✅ Все навигационные ссылки работают');
});