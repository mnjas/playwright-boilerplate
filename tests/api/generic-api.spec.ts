import { test, expect } from '@playwright/test';
const settings = require('../../config/settings.json');

test('API POST creates new resource', async ({ request }) => {
    const response = await request.post(`${settings.apiBaseUrl}/posts`, {
        data: { title: 'Hello', body: 'World', userId: 1 }
    });
    expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data).toHaveProperty('id');
});
