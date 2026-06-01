import { test, expect } from '@playwright/test';

test('Проверка разграничения прав доступа (обычный пользователь)', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'daun@mail.com');
  await page.fill('#login-password, #password', '12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  const adminLink = page.locator('a:has-text("Админ"), a:has-text("Admin")');
  if (await adminLink.count() > 0) {
    await adminLink.click();
    await expect(page.locator('.error, .alert, text="Доступ запрещен"')).toBeVisible();
    console.log('✅ Доступ к админке заблокирован');
  } else {
    await page.goto('http://localhost:5173/admin');
    await expect(page.locator('text=Доступ запрещен, text=Forbidden, .error')).toBeVisible();
    console.log('✅ Прямой доступ к админ-URL заблокирован');
  }
  const trainButton = page.locator('button:has-text("Обучение модели"), button:has-text("Train")');
  if (await trainButton.count() > 0) {
    await trainButton.first().click();
    await expect(page.locator('.error, .alert')).toBeVisible();
    console.log('✅ Запуск обучения заблокирован');
  }
});

test('Проверка разграничения прав доступа (администратор)', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'admin@example.com');
  await page.fill('#login-password, #password', 'adminpass');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  await page.click('a:has-text("Админ"), a:has-text("Admin")');
  await expect(page.locator('.admin-panel, .dashboard')).toBeVisible();
  console.log('✅ Администратор имеет доступ к админке');
});