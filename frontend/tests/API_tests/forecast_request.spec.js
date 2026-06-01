import { test, expect } from '@playwright/test';

test('GET /api/v1/ml/predictions/AAPL', async ({ request }) => {
  const response = await request.get('http://localhost:8000/api/v1/ml/predictions/AAPL?horizon_days=7');
  
  expect([200, 404]).toContain(response.status());
  
  if (response.status() === 200) {
    const body = await response.json();
    expect(body).toHaveProperty('ticker');
    expect(body).toHaveProperty('predicted_price');
  }
});