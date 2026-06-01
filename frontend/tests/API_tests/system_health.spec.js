import { test, expect } from '@playwright/test';

test('GET /api/v1/system/health', async ({ request }) => {
  const response = await request.get('http://localhost:8000/api/v1/system/health');
  
  expect(response.status()).toBe(200);
  
  const body = await response.json();
  expect(body.status).toBe('ok');
});