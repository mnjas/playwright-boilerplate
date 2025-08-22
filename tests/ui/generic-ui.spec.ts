import { test, expect } from '@playwright/test';
const settings = require('../../config/settings.json');


test('user can select variant and add product to cart', async ({ page }) => {
    await page.goto(settings.baseUrl);

    const popupClose = page.locator('button:has-text("Close")');
    if (await popupClose.isVisible()) await popupClose.click();

    //Click on first product
    await page.locator('a[href*="/product/"]').first().click();

    //Select color and size
    await page.getByRole('button', { name: 'Black' }).click({ force: true });
    await page.getByRole('button', { name: 'XS' }).click({ force: true });

    //Add to cart
    const addToCartBtn = page.getByRole('button', { name: 'Add to cart' });
    await addToCartBtn.waitFor({ state: 'visible' });
    await addToCartBtn.click({ force: true });
});