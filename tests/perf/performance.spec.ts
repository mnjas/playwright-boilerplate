import { test, expect } from '@playwright/test';
const settings = require('../../config/settings.json');

test('homepage and product page load under threshold', async ({ page }) => {
    const pages = ['/', '/product/1'];
    for (const p of pages) {
        const start = Date.now();
        await page.goto(settings.baseUrl + p, { waitUntil: 'load' });
        const duration = Date.now() - start;
        expect(duration).toBeLessThan(settings.perfThresholdMs);
    }
});

