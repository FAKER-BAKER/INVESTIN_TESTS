import { test, expect } from '@playwright/test';

test("Ошибка при вводе пароля", async ({page}) => {
    await page.goto('http://localhost:5173/login')
    await page.locator('#login-email').fill('daun@mail.com')
    await page.locator('#login-password').fill('wrongpassword')
    await page.click('button:has-text("Войти")')
    await expect(page.getByText(/неверный пароль|Нужно войти в аккаунт./i)).toBeVisible();
});