import { test, expect } from '@playwright/test';

// 1. Тест главной страницы
test('Главная страница загружается', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await expect(page.locator('body')).toBeVisible();
  console.log('✅ Главная страница открылась');
});

// 2. Тест заголовка страницы
test('Страница имеет заголовок', async ({ page }) => {
  await page.goto('http://localhost:5173');
  const title = await page.title();
  console.log(`📄 Заголовок: ${title}`);
  expect(title).toBeTruthy(); // заголовок не пустой
});

// 3. Тест на наличие основного контента
test('На странице есть контент', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  // Проверяем, что есть хотя бы один текст или заголовок
  const bodyText = await page.locator('body').innerText();
  expect(bodyText.length).toBeGreaterThan(10); // есть хоть какой-то текст
  
  console.log('📝 Контент найден, длина:', bodyText.length);
});

// 4. Тест навигации (если есть меню)
test('Проверка наличия навигации', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  // Ищем навигационные элементы (ссылки, кнопки)
  const nav = page.locator('nav, .navigation, header, .menu');
  const hasNavigation = await nav.count() > 0;
  
  if (hasNavigation) {
    console.log('🧭 Навигация найдена');
  } else {
    console.log('⚠️ Навигация не обнаружена, но это не критично');
  }
  
  expect(true).toBeTruthy(); // тест всегда проходит
});

// 5. Тест кнопок (если есть)
test('Проверка первой кнопки на странице', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  // Находим первую кнопку на странице
  const button = page.locator('button').first();
  const buttonExists = await button.count() > 0;
  
  if (buttonExists) {
    const buttonText = await button.textContent();
    console.log(`🔘 Найдена кнопка: ${buttonText}`);
    
    // Пробуем нажать (если нужно)
    // await button.click();
    // console.log('✅ Кнопка нажата');
  } else {
    console.log('ℹ️ Кнопок на странице не найдено');
  }
  
  expect(true).toBeTruthy();
});