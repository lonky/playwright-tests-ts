import { test, expect } from '@playwright/test';

test.skip('Check az items sorting', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');

    await page.getByRole('combobox').selectOption('za');

    await expect(page.locator('[data-test="item-3-title-link"]')).toHaveText('Test.allTheThings() T-Shirt (Red)');
});

test('Empty cart @problem', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveAttribute('aria-label', 'Cart, empty');
});

[
    { sitePage: 'inventory.html' },
    { sitePage: 'cart.html' },
    { sitePage: 'logout.html' },
].forEach(({ sitePage }) => {
    test(`Check ${sitePage} page`, async ({ page }) => {
        await page.goto(`https://www.saucedemo.com/${sitePage}`);

        await expect(page).toHaveURL(`https://www.saucedemo.com/${sitePage}`);
        await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    });
});
