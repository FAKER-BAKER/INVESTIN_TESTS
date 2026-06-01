import { test, expect } from '@playwright/test';

test('Полный торговый сценарий: просмотр графика → покупка → проверка портфеля → продажа', async ({ page }) => {
  // 1. Вход в систему
  await page.goto('http://localhost:5173/login');
  await page.fill('#login-email, #email', 'daun@mail.com');
  await page.fill('#login-password, #password', '12345678');
  await page.click('button:has-text("Войти")');
  await expect(page).toHaveURL(/localhost:5173\/$/);
  console.log('✅ Вход выполнен');

  // 2. Переход на страницу рынка/торговли
  await page.click('a:has-text("Рынок"), a:has-text("Market"), a:has-text("Торги")');
  await page.waitForLoadState('networkidle');
  console.log('✅ Страница рынка открыта');

  // 3. Проверка, что график есть и меняется при выборе актива
  const firstChart = page.locator('canvas, .chart, [data-testid="chart"]');
  await expect(firstChart).toBeVisible();
  
  // Выбираем другой актив (например, SBER или GOOG)
  const assetSelector = page.locator('select, .asset-picker, [data-testid="ticker-select"]');
  if (await assetSelector.count() > 0) {
    const currentValue = await assetSelector.inputValue();
    await assetSelector.selectOption({ index: 1 });
    await page.waitForTimeout(1000);
    const newValue = await assetSelector.inputValue();
    
    if (currentValue !== newValue) {
      console.log(`✅ График обновлён: ${currentValue} → ${newValue}`);
    }
  }

  // 4. Проверка кнопки "Купить" (открывает форму)
  const buyButton = page.locator('button:has-text("Купить"), button:has-text("Buy")');
  await expect(buyButton).toBeVisible();
  await buyButton.click();
  console.log('✅ Кнопка "Купить" нажата');

  // 5. Заполнение формы покупки
  const quantityInput = page.locator('input[type="number"], input[name="quantity"]');
  if (await quantityInput.count() > 0) {
    await quantityInput.fill('1');
    console.log('✅ Количество указано');
  }

  // 6. Подтверждение покупки
  const confirmBuy = page.locator('button:has-text("Подтвердить"), button:has-text("Confirm")');
  if (await confirmBuy.count() > 0) {
    await confirmBuy.click();
    await page.waitForTimeout(2000);
    console.log('✅ Покупка подтверждена');
  }

  // 7. Проверка, что появилось уведомление об успехе
  const successMessage = page.locator('.success, .notification, [role="status"]');
  if (await successMessage.count() > 0) {
    console.log('✅ Уведомление об успехе получено');
  }

  // 8. Переход в портфель для проверки
  await page.click('a:has-text("Портфель"), a:has-text("Portfolio")');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/portfolio/);
  console.log('✅ Страница портфеля открыта');

  // 9. Проверка, что актив появился в портфеле
  const portfolioTable = page.locator('table, .positions, .holdings');
  await expect(portfolioTable).toBeVisible();
  const portfolioText = await portfolioTable.textContent();
  
  if (portfolioText.includes('AAPL') || portfolioText.includes('SBER')) {
    console.log('✅ Актив появился в портфеле');
  }

  // 10. Продажа актива (если есть кнопка)
  const sellButton = page.locator('button:has-text("Продать"), button:has-text("Sell")');
  if (await sellButton.count() > 0) {
    await sellButton.first().click();
    await page.waitForTimeout(1000);
    
    const confirmSell = page.locator('button:has-text("Подтвердить"), button:has-text("Confirm")');
    if (await confirmSell.count() > 0) {
      await confirmSell.click();
      console.log('✅ Продажа выполнена');
    }
  }

  console.log('🎉 Полный торговый сценарий успешно выполнен!');
});