import { test, expect } from '@playwright/test'
import { BasePage } from '../../pages/base/BasePage';

test.describe('Simple Smoke Testing', () => {

    test('Smoke Test - Application loads', async ({ page }) => {

        await page.goto(BasePage.baseUrl);

        await expect(page).toHaveTitle('PAS App — Choose your environment');
    });

    test('Smoke Test - Login page loads', async ({ page }) => {

        await page.goto(BasePage.baseUrl);

        await expect(page.getByText('Signed in as', {exact: false})).toBeVisible();
    });
    
});