import { test, expect } from '@playwright/test';

test('POST /api/v1/system/ml/train access denied for regular user', async ({ request }) => {
  const loginResponse = await request.post('http://localhost:8000/api/v1/auth/login', {
    data: {
      email: 'daun@mail.com',
      password: '12345678'
    }
  });
  
  const { token } = await loginResponse.json();
  
  const response = await request.post('http://localhost:8000/api/v1/system/ml/train', {
    headers: {
      'Authorization': `Bearer ${token.access_token}`
    }
  });
  
  expect([401, 403]).toContain(response.status());
});