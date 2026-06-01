import { test, expect } from '@playwright/test';

test('GET /api/v1/ml/models/AAPL', async ({ request }) => {
  const response = await request.get('http://localhost:8000/api/v1/ml/models/AAPL');
  
  expect([200, 404]).toContain(response.status());
  
  if (response.status() === 200) {
    const body = await response.json();
    expect(body).toHaveProperty('model_name');
    expect(body).toHaveProperty('status');
  }
});