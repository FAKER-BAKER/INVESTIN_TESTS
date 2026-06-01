import { test, expect } from '@playwright/test';

test('POST /api/v1/system/ml/train', async ({ request }) => {
  const loginResponse = await request.post('http://localhost:8000/api/v1/auth/login', {
    data: {
      email: 'admin@example.com',
      password: 'adminpass'
    }
  });
  
  if (loginResponse.status() !== 200) {
    const fallbackResponse = await request.post('http://localhost:8000/api/v1/system/ml/train');
    expect([401, 403]).toContain(fallbackResponse.status());
    return;
  }
  
  const { access_token } = await loginResponse.json();
  
  const response = await request.post('http://localhost:8000/api/v1/system/ml/train', {
    headers: {
      'Authorization': `Bearer ${access_token}`
    }
  });
  
  expect([200, 202, 403]).toContain(response.status());
});