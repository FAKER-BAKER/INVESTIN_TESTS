import { test, expect } from '@playwright/test';

test('POST /api/v1/auth/login with wrong password', async ({ request }) => {
  const response = await request.post('http://localhost:8000/api/v1/auth/login', {
    data: {
      email: 'daun@mail.com',
      password: 'wrongpassword'
    }
  });
  
  expect(response.status()).toBe(401);
});