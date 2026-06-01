import { test, expect } from '@playwright/test';

test("Регистрация и вход", async ({page}) => {
    await page.goto('http://localhost:5173/login') 
    await page.locator('#login-email').fill('daun@mail.com')
    await page.locator('#login-password').fill('12345678')
    await page.click('button:has-text("Войти")')
    await expect(page).toHaveURL(/localhost:5173\/$/);
    await expect(page.getByRole('heading', { name: 'Обзор платформы' })).toBeVisible();
    console.log('✅ Тест пройден!');
});