import { BasePage } from '../base/BasePage.ts';
import { Page } from '@playwright/test';

// LoginPage/LandingPage
export class LoginPage extends BasePage {

    public selectors: Record<string, string> = {};

    public constructor(page: Page) {

        super(page);

        // define selectors for the login page elements with xpath
        this.selectors = {
            usernameField: "//*[@id=\"root\"]/div/div/input",
            continueButton: '//*[@id="root"]/div/div/div[4]/button'
        };

    }

    // Navigate to the login page
    public async navigateToLoginPage(): Promise<void> {
        await super.navigateTo('/login'); // you don't need /login because the app redirects to the login page by default
        await super.waitForLoadState();
    }

    // Enter the username in the username field
    public async enterUsername(username: string): Promise<void> {

        // Fill the username field with the provided username
        await super.typeText(this.selectors.usernameField, username);
    }

    public async clickContinueButton(): Promise<void> {

        // Click the continue button to proceed
        await super.clickElement(this.selectors.continueButton);

        await super.waitForLoadState();
    }

}