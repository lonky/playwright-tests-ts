import { test, chromium, expect } from '@playwright/test';

test('Setup problem user', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');
    await page.locator('[id="user-name"]').fill('problem_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);

    await context.storageState({ path: "problem-user-state.json" });
    await browser.close();
});
