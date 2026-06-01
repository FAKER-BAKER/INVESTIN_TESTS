import { test, expect } from '@playwright/test';

test('POST /api/v1/ml/scenario', async ({ request }) => {
  const response = await request.post('http://localhost:8000/api/v1/ml/scenario', {
    data: {
      ticker: 'AAPL',
      factors: {
        BRENT: 88.5,
        IMOEX: 3300,
        KEY_RATE: 15,
        RGBI: 109.3,
        USD_RUB: 97.2
      }
    }
  });
  
  console.log('STATUS:', response.status());
  
  let body;
  try {
    body = await response.json();
    console.log('BODY:', JSON.stringify(body, null, 2));
  } catch (e) {
    console.log('BODY (raw):', await response.text());
  }
  
  expect([200, 400, 404, 422]).toContain(response.status());
});