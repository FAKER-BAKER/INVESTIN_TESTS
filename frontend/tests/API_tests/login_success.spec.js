import { test, expect } from '@playwright/test';

test('POST /api/v1/auth/login', async ({ request }) => {
  const response = await request.post('http://localhost:8000/api/v1/auth/login', {
    data: {
      email: 'daun@mail.com',
      password: '12345678'
    }
  });
  
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  expect(body).toHaveProperty('token');
  expect(body.token).toHaveProperty('access_token');
});