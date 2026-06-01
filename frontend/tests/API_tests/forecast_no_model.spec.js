import { test, expect } from '@playwright/test';

test('GET /api/v1/ml/predictions/UNKNOWN_TICKER', async ({ request }) => {
  const response = await request.get('http://localhost:8000/api/v1/ml/predictions/UNKNOWN_TICKER_XYZ');
  
  expect(response.status()).toBe(404);
});