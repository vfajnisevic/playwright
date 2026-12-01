import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/home/LoginPage.ts';

import testData from '../test-data/TestData.json';

/* TESTS */
test.describe('Inforce PAS Tests', () => {

    // Before each test
    test.beforeEach(async ({ page }) => {
        console.log('====Running tests for Inforce PAS====');
    });

    const username = testData.username;

    // Run a test
    test('Login page navigation', async ({ page }) => {

        // Initialize the LoginPage
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

        // Verify that the username field is visible
        const usernameField = await page.locator(loginPage.selectors.usernameField);
        await expect(usernameField).toBeVisible();

        // Verify that the continue button is visible
        const continueButton = await page.locator(loginPage.selectors.continueButton);
        await expect(continueButton).toBeVisible();

        // Login with the username from the test data
        await loginPage.enterUsername(username);
        await expect(usernameField).toHaveValue(username);

        // Click the continue button
        await loginPage.clickContinueButton();

    });

});