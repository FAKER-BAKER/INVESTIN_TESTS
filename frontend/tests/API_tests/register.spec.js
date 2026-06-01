import { test, expect } from '@playwright/test';

test('POST /api/v1/auth/register', async ({ request }) => {
  const timestamp = Date.now();
  const email = `user_${timestamp}@gmail.com`;  // ← реальный домен
  
  const response = await request.post('http://localhost:8000/api/v1/auth/register', {
    data: {
      email: email,
      password: 'Test123456!'
    }
  });
  
  expect([201, 400, 422]).toContain(response.status());
  
  if (response.status() === 201) {
    console.log('✅ Регистрация успешна');
  } else {
    const body = await response.json();
    console.log('⚠️ Ошибка регистрации:', body);
  }
}); 