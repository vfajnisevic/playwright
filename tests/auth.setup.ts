import {test as setup, expect } from '@playwright/test';
import { BasePage } from '../pages/base/BasePage.ts';
import { LoginPage } from '../pages/home/LoginPage.ts';
import { EnvironmentPage } from '../pages/home/EnvironmentPage.ts';
import fs from 'fs'; // unused; for creating a folder

/* 
    Do the Login process only once
    Authenticate once, save your authentication information, and reuse it across multiple tests.
*/

setup('Authenticate', async ({page}) => {
    await page.goto(BasePage.baseUrl);
    
    // Initialize Login Page objects
    const loginPage = new LoginPage(page);
    const environmentPage = new EnvironmentPage(page);

    // Verify that the email field is visible
    await expect(loginPage.emailField).toBeVisible();

    // Verify that the password field is visible
    await expect(loginPage.passwordField).toBeVisible();

    // Verify that the Sign in button is visible
    await expect(loginPage.signInButton).toBeVisible();

    // Login with email & password
    await loginPage.emailField.fill(LoginPage.email);
    await loginPage.passwordField.fill(LoginPage.password);

    await loginPage.signInButton.click();

    // Verify that Testing Environment button is visible
    await expect(environmentPage.testingEnvironmentButton).toBeVisible();

    await environmentPage.testingEnvironmentButton.click();

    // Go to a new page
    await page.goto(BasePage.inforcePASURL);

    // Loading wheel
    //await expect(page.locator('section.pas-loading-panel')).toBeVisible();
    await expect(page.getByRole('status')).toBeVisible();

    // Verify that the link is good
    await expect(page).toHaveURL(BasePage.inforcePASURL);

    // Make a folder to store auth data
    //fs.mkdirSync('playwright/.auth');
    
    // Store data needed for authentication
    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

    console.log('AUTH FILE CREATED: ', 'playwright/.auth/user.json');

});